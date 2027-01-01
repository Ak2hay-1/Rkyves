import { createHmac } from "node:crypto";
import { test, expect } from "@playwright/test";
import type { schema } from "@/lib/db";
import { getClientIp } from "@/lib/os/api-utils";
import { blockedUntil, LOGIN_LIMITS, networkOf, type WrongTry } from "@/lib/os/auth/login-limit";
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

test.describe("Limit on wrong sign-in tries", () => {
  const now = new Date("2026-01-15T06:00:00Z");
  const minutesAgo = (m: number) => new Date(now.getTime() - m * 60_000);
  const who = { email: "a@example.com", ip: "192.0.2.1" };
  const tries = (n: number, over: Partial<WrongTry> = {}) =>
    Array.from({ length: n }, (): WrongTry => ({ ...who, at: minutesAgo(1), ...over }));
  const free = { address: 0, account: 0 };

  test("the same e-mail and address is stopped at the limit, until the oldest try is 15 minutes old", () => {
    const { tries: max } = LOGIN_LIMITS.pair;
    expect(blockedUntil(tries(max - 1), who, now)).toEqual(free);
    const mixed = [...tries(max - 1), ...tries(1, { at: minutesAgo(10) })];
    expect(blockedUntil(mixed, who, now).address).toBe(now.getTime() + 5 * 60_000);
    expect(blockedUntil(tries(max, { at: minutesAgo(15) }), who, now)).toEqual(free);
  });

  test("other people are not held back by it", () => {
    const wrong = tries(LOGIN_LIMITS.pair.tries);
    expect(blockedUntil(wrong, { ...who, ip: "192.0.2.2" }, now)).toEqual(free);
    expect(blockedUntil(wrong, { ...who, email: "b@example.com" }, now)).toEqual(free);
  });

  test("one address trying many e-mails, and one e-mail tried from many addresses", () => {
    const manyEmails = Array.from({ length: LOGIN_LIMITS.address.tries }, (_, i) => tries(1, { email: `${i}@example.com` })[0]);
    expect(blockedUntil(manyEmails, who, now).address).toBeGreaterThan(now.getTime());
    const manyAddresses = Array.from({ length: LOGIN_LIMITS.account.tries }, (_, i) => tries(1, { ip: `198.51.100.${i}` })[0]);
    expect(blockedUntil(manyAddresses, who, now)).toMatchObject({ address: 0, account: now.getTime() + 59 * 60_000 });
  });

  test("the visitor's address cannot be made up behind Cloudflare", () => {
    const from = (headers: Record<string, string>) => getClientIp({ headers: new Headers(headers) });
    const made = "1.2.3.4, 198.51.100.7, 172.68.0.1";
    expect(from({ "cf-connecting-ip": "198.51.100.7", "x-forwarded-for": made })).toBe("198.51.100.7");
    expect(from({ "x-forwarded-for": "1.2.3.4, 198.51.100.7" })).toBe("198.51.100.7");
    expect(from({ "x-forwarded-for": "not an address" })).toBeUndefined();
    expect(from({})).toBeUndefined();
  });

  test("a block of IPv6 addresses counts as one", () => {
    expect(networkOf("2001:db8:1:2:aaaa::1")).toBe(networkOf("2001:0DB8:1:2:ffff:1:2:3"));
    expect(networkOf("2001:db8:1:2::1")).not.toBe(networkOf("2001:db8:1:3::1"));
    expect(networkOf("2001:db8::1")).toBe("2001:db8:0:0::/64");
    expect(networkOf("::1")).toBe("0:0:0:0::/64");
    expect(networkOf("::ffff:192.0.2.1")).toBe("192.0.2.1");
    expect(networkOf("192.0.2.1")).toBe("192.0.2.1");
    expect(networkOf(undefined)).toBeNull();
  });

  for (const path of ["/api/os/auth/login", "/api/portal/auth/login"]) {
    test(`${path} answers 429 after too many wrong tries`, async () => {
      // Local only: it writes wrong tries to the audit log.
      test.skip(!isLocal, "Runs against a local server only");
      const api = await createAnonymousApiClient();
      const data = { email: `limit-${Date.now()}@example.com`, password: "wrong-password-xyz" };
      const headers = { "x-forwarded-for": `203.0.113.${Date.now() % 250}` };
      for (let i = 0; i < LOGIN_LIMITS.pair.tries; i++) {
        expect((await api.post(path, { data, headers })).status()).toBe(401);
      }
      const blocked = await api.post(path, { data, headers });
      expect(blocked.status()).toBe(429);
      expect((await blocked.json()).error).toMatch(/Try again in 1[45] minutes/);
      expect(Number(blocked.headers()["retry-after"])).toBeGreaterThan(0);
      await api.dispose();
    });
  }
});
