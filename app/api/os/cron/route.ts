import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/os/auth/session";
import { hasPermission } from "@/lib/os/auth/rbac";
import { isDbConfigured } from "@/lib/db";
import { processOverdueInvoices, processRenewalReminders } from "@/lib/os/automation";
import { hasBearerSecret } from "@/lib/os/webhook-auth";

async function runAutomation() {
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { overdueInvoices } = await processOverdueInvoices();
  const { renewalReminders, suspended, suspendFailed } = await processRenewalReminders();

  const parts = [`overdue invoices: ${overdueInvoices}`, `renewal reminders: ${renewalReminders}`];
  if (suspended) parts.push(`Cullinos tenants suspended: ${suspended}`);
  if (suspendFailed) parts.push(`Cullinos tenants that could not be suspended: ${suspendFailed}`);

  return NextResponse.json({
    success: true,
    message: parts.join(", "),
    processed: ["overdue_invoices", "renewal_reminders"],
    timestamp: new Date().toISOString(),
  });
}

/** The daily job. Vercel calls it with GET and `Authorization: Bearer <CRON_SECRET>`. */
export async function GET(req: NextRequest) {
  if (!process.env.CRON_SECRET) {
    console.error("[Automation] Daily job refused: CRON_SECRET is not set");
    return NextResponse.json({ error: "The daily job is not set up" }, { status: 503 });
  }
  if (!hasBearerSecret(req.headers.get("authorization"), process.env.CRON_SECRET)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return runAutomation();
}

/** "Run now" in Settings, for staff who may manage settings. Also takes the same secret as the daily job. */
export async function POST(req: NextRequest) {
  if (!hasBearerSecret(req.headers.get("authorization"), process.env.CRON_SECRET)) {
    const user = await getSessionUser();
    if (!user || !hasPermission(user.role, "settings.manage")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }
  return runAutomation();
}
