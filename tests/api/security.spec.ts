import { createHmac } from "node:crypto";
import { test, expect } from "@playwright/test";
import type { schema } from "@/lib/db";
import { planRenewal } from "@/lib/os/automation-due";
import { hasBearerSecret, isRazorpaySignature } from "@/lib/os/webhook-auth";
import { createAnonymousApiClient, createOsApiClient, createPortalApiClient } from "../shared/api-client";

const isLocal = /localhost|127\.0\.0\.1/.test(process.env.BASE_URL ?? "");
const DAY = 24 * 60 * 60 * 1000;

// 503 means that the secret is not set on that server; both answers refuse the call.
const REFUSED = [401, 503];

test.describe("Daily job and webhooks refuse strangers @prod-safe", () => {
  test("daily job refuses a call with no secret or a wrong one", async () => {
    const api = await createAnonymousApiClient();
    expect(REFUSED).toContain((await api.get("/api/os/cron")).status());
    const wrong = await api.get("/api/os/cron", { headers: { authorization: "Bearer wrong" } });
    expect(REFUSED).toContain(wrong.status());
    await api.dispose();
  });

  test("a signed-in browser cannot start the job by opening its address", async () => {
    // Local only: if this ever broke, the call would send real reminders.
    test.skip(!isLocal, "Runs against a local server only");
    const api = await createOsApiClient();
    expect(REFUSED).toContain((await api.get("/api/os/cron")).status());
    await api.dispose();
  });

  test("Run now refuses visitors and clients", async () => {
    test.skip(!isLocal, "Runs against a local server only");
    for (const api of [await createAnonymousApiClient(), await createPortalApiClient()]) {
      expect((await api.post("/api/os/cron")).status()).toBe(401);
      await api.dispose();
    }
  });

  test("reminder list needs a member of staff who can manage settings", async () => {
    const anonymous = await createAnonymousApiClient();
    expect((await anonymous.get("/api/os/cron/preview")).status()).toBe(401);
    await anonymous.dispose();

    const client = await createPortalApiClient();
    expect((await client.get("/api/os/cron/preview")).status()).toBe(403);
    await client.dispose();
  });

  test("Razorpay webhook refuses messages without a valid signature", async () => {
    const api = await createAnonymousApiClient();
    const data = { event: "test.unsigned", payload: {} };
    expect(REFUSED).toContain((await api.post("/api/webhooks/razorpay", { data })).status());
    const headers = { "x-razorpay-signature": "0".repeat(64) };
    expect(REFUSED).toContain((await api.post("/api/webhooks/razorpay", { data, headers })).status());
    await api.dispose();
  });
});

test.describe("Signature and secret checks", () => {
  const body = Buffer.from('{"event":"subscription.charged","note":"₹"}');
  const sign = (secret: string) => createHmac("sha256", secret).update(body).digest("hex");

  test("Razorpay signature", () => {
    expect(isRazorpaySignature(body, sign("right"), "right")).toBe(true);
    expect(isRazorpaySignature(body, sign("wrong"), "right")).toBe(false);
    expect(isRazorpaySignature(Buffer.concat([body, Buffer.from(" ")]), sign("right"), "right")).toBe(false);
    for (const bad of [null, "", "zz", sign("right").slice(2), `${sign("right")}00`]) {
      expect(isRazorpaySignature(body, bad, "right")).toBe(false);
    }
  });

  test("bearer secret", () => {
    expect(hasBearerSecret("Bearer s3cret", "s3cret")).toBe(true);
    for (const bad of [null, "", "s3cret", "Bearer ", "Bearer s3cre", "Bearer s3cret2"]) {
      expect(hasBearerSecret(bad, "s3cret")).toBe(false);
    }
    expect(hasBearerSecret("Bearer undefined", undefined)).toBe(false);
    expect(hasBearerSecret("Bearer ", "")).toBe(false);
  });
});

test.describe("Which renewal reminder is sent", () => {
  type Renewal = typeof schema.renewals.$inferSelect;
  const now = new Date("2026-01-15T06:00:00Z");
  const plan = (days: number, sent: Partial<Renewal> = {}) =>
    planRenewal({ status: "upcoming", renewalDate: new Date(now.getTime() + days * DAY), ...sent } as Renewal, now);

  test("nothing before the 30-day mark or once that step is done", () => {
    expect(plan(31)).toBeNull();
    expect(plan(29, { reminderSent30: true })).toBeNull();
  });

  test("one reminder at each step", () => {
    expect(plan(29.5)).toMatchObject({ flags: ["reminderSent30"], reminder: { daysLeft: 30 }, expires: false });
    expect(plan(6.5, { reminderSent30: true, reminderSent15: true })).toMatchObject({
      flags: ["reminderSent7"],
      reminder: { daysLeft: 7 },
      updates: { status: "due_soon" },
    });
  });

  test("a renewal that passed several steps gets one reminder with the real number of days", () => {
    expect(plan(4.2)).toMatchObject({
      flags: ["reminderSent7", "reminderSent15", "reminderSent30"],
      reminder: { daysLeft: 5, message: "Renewal in 5 days" },
    });
  });

  test("a passed renewal expires, with one last reminder at most", () => {
    expect(plan(-0.25)).toMatchObject({ reminder: { daysLeft: 0, message: "Renewal due today" }, expires: true });
    expect(plan(-40)).toMatchObject({ reminder: { daysLeft: -40 }, updates: { status: "expired" } });
    expect(plan(-1, { reminderSent0: true, reminderSent7: true })).toMatchObject({ reminder: null, expires: true });
  });
});
