"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/os/ui/card";
import { Badge } from "@/components/os/ui/badge";
import { Button } from "@/components/os/ui/button";
import type { AutomationPreview } from "@/lib/os/automation-due";

type Busy = "preview" | "run" | null;

export function AutomationCard({ cronOk }: { cronOk: boolean }) {
  const [busy, setBusy] = useState<Busy>(null);
  const [preview, setPreview] = useState<AutomationPreview | null>(null);
  const [result, setResult] = useState("");

  async function call(kind: Exclude<Busy, null>) {
    if (kind === "run" && !confirm("Run the job now? It sends the reminders to clients straight away.")) return;
    setBusy(kind);
    setResult("");
    try {
      const res =
        kind === "run"
          ? await fetch("/api/os/cron", { method: "POST" })
          : await fetch("/api/os/cron/preview", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      if (kind === "preview") {
        setPreview(data);
      } else {
        setPreview(null);
        setResult(`Success: ${data.message || "Cron completed"}`);
      }
    } catch (err) {
      setResult(`Error: ${err instanceof Error ? err.message : "Failed"}`);
    } finally {
      setBusy(null);
    }
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Automation Cron</CardTitle>
          <CardDescription>Daily at 6:00 AM UTC (11:30 AM IST)</CardDescription>
        </div>
        <Badge variant={cronOk ? "success" : "warning"}>{cronOk ? "Connected" : "Not configured"}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted">
          Sends overdue invoice and renewal reminders to clients. The daily run requires{" "}
          <code className="rounded bg-white/5 px-1">CRON_SECRET</code> in environment.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => call("preview")} disabled={busy !== null}>
            {busy === "preview" && <Loader2 className="h-4 w-4 animate-spin" />}
            See who would get a message
          </Button>
          <Button variant="outline" onClick={() => call("run")} disabled={busy !== null}>
            {busy === "run" && <Loader2 className="h-4 w-4 animate-spin" />}
            Run Now (manual)
          </Button>
        </div>
        <div aria-live="polite" className="space-y-4">
          {result && <p className="text-sm text-muted">{result}</p>}
          {preview && <PreviewList preview={preview} />}
        </div>
      </CardContent>
    </Card>
  );
}

function PreviewList({ preview }: { preview: AutomationPreview }) {
  const { channels, messages, changes } = preview;
  return (
    <div className="space-y-4 text-sm">
      <p className="font-medium">
        {messages.length === 0
          ? "No client would get a message if the job ran now."
          : `${messages.length} ${messages.length === 1 ? "message" : "messages"} would go to clients if the job ran now. Nothing has been sent.`}
      </p>
      {messages.length > 0 && !channels.email && (
        <p className="text-amber-400">
          E-mail will not reach clients until <code className="rounded bg-white/5 px-1">RESEND_API_KEY</code> and{" "}
          <code className="rounded bg-white/5 px-1">RESEND_FROM_EMAIL</code> are both set. Reminders are marked as sent
          all the same.
        </p>
      )}
      {messages.length > 0 && (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {messages.map((message, i) => {
            const targets = [message.email, channels.whatsapp && message.phone ? `WhatsApp ${message.phone}` : null];
            return (
              <li key={i} className="px-4 py-3">
                <p className="font-medium">{message.client}</p>
                <p>{message.about}</p>
                <p className="break-all text-muted">{targets.filter(Boolean).join(", ") || "No contact details"}</p>
              </li>
            );
          })}
        </ul>
      )}
      {changes.length > 0 && (
        <div>
          <p className="mb-1 font-medium">It would also change:</p>
          <ul className="list-disc space-y-1 pl-5 text-muted">
            {changes.map((change, i) => (
              <li key={i}>
                {change.client}: {change.what}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
