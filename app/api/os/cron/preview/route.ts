import { NextResponse } from "next/server";
import { requireDb, requirePermission } from "@/lib/os/api-utils";
import { previewAutomationRun } from "@/lib/os/automation-due";

/** Who would get a message if the daily job ran now. Sends nothing and changes nothing. */
export async function GET() {
  const auth = await requirePermission("settings.manage");
  if (!auth.ok) return auth.response;
  const dbErr = requireDb();
  if (dbErr) return dbErr;

  return NextResponse.json(await previewAutomationRun(), { headers: { "Cache-Control": "no-store" } });
}
