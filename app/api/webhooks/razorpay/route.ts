import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb, isDbConfigured, schema } from "@/lib/db";
import { updateCullinosEntitlements } from "@/lib/os/cullinos";
import { emitAutomationEvent } from "@/lib/os/automation";
import { isRazorpaySignature } from "@/lib/os/webhook-auth";

/** Payment messages from Razorpay. Only messages signed with RAZORPAY_WEBHOOK_SECRET are read. */
export async function POST(req: NextRequest) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[Razorpay] Message refused: RAZORPAY_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "Razorpay webhook is not set up" }, { status: 503 });
  }

  const rawBody = Buffer.from(await req.arrayBuffer());
  if (!isRazorpaySignature(rawBody, req.headers.get("x-razorpay-signature"), secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  if (!isDbConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });

  let body;
  try {
    body = JSON.parse(rawBody.toString("utf8"));
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  const event = body.event;
  const payload = body.payload?.subscription?.entity ?? body.payload?.payment?.entity;
  const razorpaySubId = payload?.id ?? payload?.subscription_id;

  if (!razorpaySubId) return NextResponse.json({ received: true });

  const db = getDb();
  const [sub] = await db
    .select()
    .from(schema.saasSubscriptions)
    .where(eq(schema.saasSubscriptions.razorpaySubscriptionId, razorpaySubId))
    .limit(1);

  if (!sub) return NextResponse.json({ received: true, matched: false });

  const [tenant] = sub.tenantId
    ? await db.select().from(schema.cullinosTenants).where(eq(schema.cullinosTenants.id, sub.tenantId)).limit(1)
    : [];

  // A failed Cullinos call is answered with an error at the end, so that Razorpay sends the message again.
  let cullinosFailed = false;
  const syncCullinos = async (orgId: string, change: Parameters<typeof updateCullinosEntitlements>[1]) => {
    try {
      await updateCullinosEntitlements(orgId, change);
      return true;
    } catch (err) {
      console.error(`[Razorpay] ${event}: Cullinos was not updated:`, err);
      cullinosFailed = true;
      return false;
    }
  };

  if (event === "subscription.charged" || event === "payment.captured") {
    const periodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await db.update(schema.saasSubscriptions).set({
      status: "active",
      graceUntil: null,
      currentPeriodEnd: periodEnd,
    }).where(eq(schema.saasSubscriptions.id, sub.id));

    if (sub.serviceId) {
      await db.update(schema.services).set({ expiryDate: periodEnd, status: "active" }).where(eq(schema.services.id, sub.serviceId));
    }

    if (tenant?.cullinosOrgId) {
      await syncCullinos(tenant.cullinosOrgId, { status: "active" });
    }

    await emitAutomationEvent("payment.received", { clientId: sub.clientId, metadata: { source: "razorpay", subscriptionId: sub.id } });
  }

  if (event === "subscription.pending" || event === "payment.failed") {
    const graceUntil = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await db.update(schema.saasSubscriptions).set({ status: "past_due", graceUntil }).where(eq(schema.saasSubscriptions.id, sub.id));

    if (tenant?.cullinosOrgId) {
      await syncCullinos(tenant.cullinosOrgId, { status: "past_due", graceUntil: graceUntil.toISOString() });
    }
  }

  if (event === "subscription.cancelled") {
    await db.update(schema.saasSubscriptions).set({ status: "cancelled", cancelledAt: new Date() }).where(eq(schema.saasSubscriptions.id, sub.id));
    if (tenant?.cullinosOrgId && (await syncCullinos(tenant.cullinosOrgId, { status: "suspended" }))) {
      await db.update(schema.cullinosTenants).set({ status: "cancelled" }).where(eq(schema.cullinosTenants.id, tenant.id));
    }
  }

  if (cullinosFailed) {
    return NextResponse.json({ error: "Saved, but Cullinos was not updated", event }, { status: 502 });
  }
  return NextResponse.json({ received: true, event });
}
