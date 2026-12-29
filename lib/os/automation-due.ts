/**
 * What the daily job would do right now. Everything here only reads, so the job and the
 * "who would get a message" list in Settings work from the same rules.
 */

import { and, eq, inArray, isNotNull, lt } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { isWhatsAppConfigured } from "@/lib/os/notifications/whatsapp";

const DAY = 24 * 60 * 60 * 1000;

type Renewal = typeof schema.renewals.$inferSelect;

/** Most urgent first. */
const REMINDER_STEPS = [
  { days: 0, flag: "reminderSent0" },
  { days: 7, flag: "reminderSent7" },
  { days: 15, flag: "reminderSent15" },
  { days: 30, flag: "reminderSent30" },
] as const;

export type ReminderFlag = (typeof REMINDER_STEPS)[number]["flag"];

function reminderMessage(daysLeft: number) {
  if (daysLeft < 0) return "Renewal date has passed";
  if (daysLeft === 0) return "Renewal due today";
  return `Renewal in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`;
}

/**
 * Works out what one renewal needs. A renewal that has reached several reminder steps at once
 * gets only the most urgent one, and the earlier steps are marked as done.
 */
export function planRenewal(renewal: Renewal, now: Date) {
  const date = new Date(renewal.renewalDate);
  const reached = REMINDER_STEPS.filter((step) => date.getTime() <= now.getTime() + step.days * DAY);
  const flags = reached.filter((step) => !renewal[step.flag]).map((step) => step.flag);
  const expires = date < now;
  if (flags.length === 0 && !expires) return null;

  const daysLeft = Math.ceil((date.getTime() - now.getTime()) / DAY) || 0;
  const remind = reached.length > 0 && !renewal[reached[0].flag];

  const updates: Partial<Renewal> = Object.fromEntries(flags.map((flag) => [flag, true]));
  if (expires) updates.status = "expired";
  else if (flags.includes("reminderSent7")) updates.status = "due_soon";

  return {
    renewal,
    flags,
    updates,
    expires,
    reminder: remind ? { daysLeft, message: reminderMessage(daysLeft) } : null,
  };
}

export async function findOverdueInvoices(now: Date) {
  return getDb()
    .select()
    .from(schema.invoices)
    .where(and(eq(schema.invoices.status, "sent"), lt(schema.invoices.dueDate, now)));
}

export async function findDueRenewals(now: Date) {
  const renewals = await getDb()
    .select()
    .from(schema.renewals)
    .where(inArray(schema.renewals.status, ["upcoming", "due_soon"]));
  return renewals.map((renewal) => planRenewal(renewal, now)).filter((plan) => plan !== null);
}

/** Restaurants whose payment is late and whose grace period has ended. */
export async function findTenantsPastGrace(now: Date) {
  const rows = await getDb()
    .select({ sub: schema.saasSubscriptions, tenant: schema.cullinosTenants })
    .from(schema.saasSubscriptions)
    .innerJoin(schema.cullinosTenants, eq(schema.saasSubscriptions.tenantId, schema.cullinosTenants.id))
    .where(
      and(
        eq(schema.saasSubscriptions.status, "past_due"),
        lt(schema.saasSubscriptions.graceUntil, now),
        isNotNull(schema.cullinosTenants.cullinosOrgId)
      )
    );
  return rows.flatMap(({ sub, tenant }) =>
    tenant.cullinosOrgId ? [{ sub, tenant: { ...tenant, cullinosOrgId: tenant.cullinosOrgId } }] : []
  );
}

export type AutomationPreview = {
  /** Whether a message of each kind can reach clients with the current settings. */
  channels: { email: boolean; whatsapp: boolean };
  /** One entry for each client message that a run would send now. */
  messages: { client: string; email: string | null; phone: string | null; about: string }[];
  /** Changes that a run would make without telling the client. */
  changes: { client: string; what: string }[];
};

/** The list for Settings. Sends nothing and changes nothing. */
export async function previewAutomationRun(now = new Date()): Promise<AutomationPreview> {
  const db = getDb();
  const [invoices, renewals, tenants, clientRows, serviceRows] = await Promise.all([
    findOverdueInvoices(now),
    findDueRenewals(now),
    findTenantsPastGrace(now),
    db.select().from(schema.clients),
    db.select().from(schema.services),
  ]);
  const clients = new Map(clientRows.map((client) => [client.id, client]));
  const services = new Map(serviceRows.map((service) => [service.id, service]));
  const contact = (clientId: string) => {
    const client = clients.get(clientId);
    return {
      client: client?.companyName ?? "Unknown client",
      email: client?.email || null,
      phone: client?.whatsapp || client?.phone || null,
    };
  };

  const messages: AutomationPreview["messages"] = [];
  const changes: AutomationPreview["changes"] = [];

  for (const invoice of invoices) {
    messages.push({ ...contact(invoice.clientId), about: `Invoice ${invoice.invoiceNumber} is overdue` });
  }
  for (const { renewal, reminder, expires } of renewals) {
    const service = services.get(renewal.serviceId);
    const name = service?.name ?? "Unknown service";
    // Clients hear about a renewal only when the service has an expiry date, as in the reminder itself.
    if (reminder && service?.expiryDate) {
      messages.push({ ...contact(renewal.clientId), about: `${name}: ${reminder.message.toLowerCase()}` });
    }
    if (expires) {
      changes.push({ client: contact(renewal.clientId).client, what: `${name} is marked as expired` });
    }
  }
  for (const { sub } of tenants) {
    changes.push({ client: contact(sub.clientId).client, what: "Cullinos is suspended, because the payment is late" });
  }

  return {
    channels: {
      email: Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL),
      whatsapp: isWhatsAppConfigured(),
    },
    messages,
    changes,
  };
}
