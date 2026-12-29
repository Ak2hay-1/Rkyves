/**
 * Cullinos API client for Rkyves OS provisioning and entitlement sync.
 */

export class CullinosNotConfiguredError extends Error {
  constructor() {
    super("Cullinos is not connected. Set CULLINOS_API_URL and CULLINOS_PROVISION_KEY.");
    this.name = "CullinosNotConfiguredError";
  }
}

/** There is no default key: without a real one in the environment, nothing is sent to Cullinos. */
function getConfig() {
  const url = process.env.CULLINOS_API_URL?.trim().replace(/\/+$/, "");
  const key = process.env.CULLINOS_PROVISION_KEY?.trim();
  // "change-me…" is the sample value that used to be in this public code, so it is not a secret.
  if (!url || !key || key.startsWith("change-me")) return null;
  return { url, key };
}

export function isCullinosConfigured() {
  return getConfig() !== null;
}

function requireConfig() {
  const config = getConfig();
  if (!config) throw new CullinosNotConfiguredError();
  return config;
}

export type ProvisionInput = {
  rkyvesClientId: string;
  companyName: string;
  planSlug: string;
  adminEmail: string;
  adminPassword: string;
  outletName: string;
  adminName?: string;
};

export type ProvisionResult = {
  organizationId: string;
  outletId: string;
  adminUserId: string;
  subscriptionId: string;
  slug: string;
  adminUrl: string;
};

export async function provisionCullinosTenant(input: ProvisionInput): Promise<ProvisionResult> {
  const { url, key } = requireConfig();
  const res = await fetch(`${url}/internal/provision`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-internal-key": key,
    },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Cullinos provision failed: ${text}`);
  }

  return res.json() as Promise<ProvisionResult>;
}

export async function updateCullinosEntitlements(
  orgId: string,
  body: { status?: string; planSlug?: string; graceUntil?: string }
) {
  const { url, key } = requireConfig();
  const res = await fetch(`${url}/internal/subscriptions/${orgId}/entitlements`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "x-internal-key": key,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Cullinos entitlement update failed: ${await res.text()}`);
  }

  return res.json();
}

export async function getCullinosHealth(orgId: string) {
  const config = getConfig();
  if (!config) return null;
  const res = await fetch(`${config.url}/internal/organizations/${orgId}/health`, {
    headers: { "x-internal-key": config.key },
  });
  if (!res.ok) return null;
  return res.json();
}

/** Turns a failed Cullinos call into an answer that the staff area can show. */
export function cullinosFailure(err: unknown): { error: string; status: number } {
  if (err instanceof CullinosNotConfiguredError) return { error: err.message, status: 503 };
  console.error("[Cullinos] Call failed:", err);
  return { error: "Cullinos could not be reached or refused the change. Nothing was changed here.", status: 502 };
}
