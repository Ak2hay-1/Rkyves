"use client";
import { AutomationCard } from "@/components/os/AutomationCard";
import { CullinosTenantActions } from "@/components/os/CullinosPanel";
const data = {
  channels: { email: false, whatsapp: false },
  messages: [
    { client: "Sample Cafe", email: "owner@example.com", phone: null, about: "Invoice INV-001 is overdue" },
    { client: "A Client With A Rather Long Company Name Pvt Ltd", email: "accounts.department@long-company-name.example.com", phone: null, about: "Cloud Hosting: renewal in 9 days" },
    { client: "Sample Shop", email: null, phone: null, about: "Domain: renewal date has passed" },
  ],
  changes: [{ client: "Sample Shop", what: "Domain is marked as expired" }],
};
if (typeof window !== "undefined") {
  window.fetch = async (input) =>
    String(input).includes("preview") ? Response.json(data) : String(input).includes("suspend") ? Response.json({ error: "Cullinos is not connected. Set CULLINOS_API_URL and CULLINOS_PROVISION_KEY." }, { status: 503 }) : Response.json({ message: "overdue invoices: 1, renewal reminders: 2" });
}
export default function Page() {
  return <main className="min-h-screen space-y-6 bg-background p-4 pt-40 text-foreground"><AutomationCard cronOk={false} /><CullinosTenantActions tenantId="x" status="active" /></main>;
}
