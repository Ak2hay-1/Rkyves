/**
 * Limits wrong sign-in tries for the staff and client sign-in pages.
 *
 * Wrong tries are kept as "login_failed" rows in the audit log, so the limit holds across
 * all servers, needs no table of its own, and staff can see the tries on the Audit page.
 */

import { and, desc, eq, gt, inArray, or, sql } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { getDb, schema } from "@/lib/db";
import { getClientIp } from "@/lib/os/api-utils";

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

export const LOGIN_LIMITS = {
  /** The same e-mail from the same address. */
  pair: { tries: 5, window: 15 * MINUTE },
  /** Any e-mails from the same address. Higher, because an office can share one address. */
  address: { tries: 20, window: 15 * MINUTE },
  /** The same e-mail from anywhere, for guesses spread over many addresses. */
  account: { tries: 50, window: 60 * MINUTE },
} as const;

const LONGEST_WINDOW = Math.max(...Object.values(LOGIN_LIMITS).map((limit) => limit.window));

/** How long an address that signed in to an account stays exempt from that account's overall limit. */
const KNOWN_ADDRESS_FOR = 30 * DAY;

/** `ip` is what `networkOf` gives, not the full address. */
export type WrongTry = { email: string | null; ip: string | null; at: Date };

/**
 * One home or phone gets a whole block of IPv6 addresses (a /64) and can use a new one for every
 * try, so the limits count the block. An IPv4 address stands for itself.
 */
export function networkOf(ip: string | null | undefined) {
  if (!ip) return null;
  const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (mapped) return mapped[1];
  if (!ip.includes(":")) return ip;
  const [head, tail] = ip.toLowerCase().split("%")[0].split("::");
  const start = head ? head.split(":") : [];
  const end = tail ? tail.split(":") : [];
  const missing = tail === undefined ? 0 : 8 - start.length - end.length;
  const groups = [...start, ...Array<string>(Math.max(0, missing)).fill("0"), ...end];
  return `${groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(":")}::/64`;
}

/**
 * When the next try is allowed, given the wrong tries so far. `account` is kept apart from the
 * others, because a stranger can fill it and so must not be able to shut the owner out with it.
 */
export function blockedUntil(tries: WrongTry[], who: { email: string; ip: string | null }, now: Date) {
  const until = (limit: { tries: number; window: number }, matches: (t: WrongTry) => boolean) => {
    const times = tries
      .filter((t) => matches(t) && t.at.getTime() > now.getTime() - limit.window)
      .map((t) => t.at.getTime())
      .sort((a, b) => b - a);
    return times.length >= limit.tries ? times[limit.tries - 1] + limit.window : 0;
  };

  return {
    address: Math.max(
      until(LOGIN_LIMITS.pair, (t) => t.email === who.email && t.ip === who.ip),
      until(LOGIN_LIMITS.address, (t) => t.ip === who.ip)
    ),
    account: until(LOGIN_LIMITS.account, (t) => t.email === who.email),
  };
}

async function readWrongTries(email: string, ip: string | null): Promise<(WrongTry & { id: string })[]> {
  const log = schema.auditLogs;
  const loggedEmail = sql<string | null>`${log.changes}->>'email'`;
  const loggedNetwork = sql<string | null>`${log.changes}->>'network'`;
  return getDb()
    .select({ id: log.id, email: loggedEmail, ip: loggedNetwork, at: log.createdAt })
    .from(log)
    .where(
      and(
        eq(log.action, "login_failed"),
        gt(log.createdAt, new Date(Date.now() - LONGEST_WINDOW)),
        or(eq(loggedEmail, email), ip === null ? sql`${loggedNetwork} is null` : eq(loggedNetwork, ip))
      )
    )
    .orderBy(desc(log.createdAt))
    .limit(500);
}

/** True when this account signed in from this network not long ago. */
async function isKnownAddress(email: string, ip: string | null) {
  if (!ip) return false;
  const used = await getDb()
    .selectDistinct({ ip: schema.auditLogs.ipAddress })
    .from(schema.auditLogs)
    .innerJoin(schema.users, eq(schema.auditLogs.userId, schema.users.id))
    .where(
      and(
        eq(schema.users.email, email),
        inArray(schema.auditLogs.action, ["login", "portal_login"]),
        gt(schema.auditLogs.createdAt, new Date(Date.now() - KNOWN_ADDRESS_FOR))
      )
    );
  return used.some((login) => networkOf(login.ip) === ip);
}

async function waitFor(tries: WrongTry[], email: string, ip: string | null) {
  const now = new Date();
  const blocked = blockedUntil(tries, { email, ip }, now);
  let until = blocked.address;
  if (blocked.account > until && !(await isKnownAddress(email, ip))) until = blocked.account;
  return Math.max(0, until - now.getTime());
}

function tooManyTries(wait: number) {
  const minutes = Math.max(1, Math.ceil(wait / MINUTE));
  return NextResponse.json(
    { error: `Too many wrong tries. Try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.` },
    { status: 429, headers: { "Retry-After": String(Math.max(1, Math.ceil(wait / 1000))) } }
  );
}

/**
 * Call before checking a password. The try is saved as a wrong one first and taken back by
 * `passwordWasRight`, so many tries sent at the same moment cannot slip past the limit.
 */
export async function startLoginTry(
  typedEmail: string,
  area: "staff" | "client",
  req: NextRequest
): Promise<{ ok: true; passwordWasRight: () => Promise<void> } | { ok: false; response: NextResponse }> {
  const email = typedEmail.toLowerCase();
  const fullIp = getClientIp(req);
  const ip = networkOf(fullIp);
  const db = getDb();

  const wait = await waitFor(await readWrongTries(email, ip), email, ip);
  if (wait > 0) return { ok: false, response: tooManyTries(wait) };

  const [saved] = await db
    .insert(schema.auditLogs)
    .values({
      action: "login_failed",
      entityType: "user",
      changes: { email, area, network: ip },
      ipAddress: fullIp,
      userAgent: req.headers.get("user-agent")?.slice(0, 300),
    })
    .returning({ id: schema.auditLogs.id });
  const takeBack = async () => {
    await db.delete(schema.auditLogs).where(eq(schema.auditLogs.id, saved.id));
  };

  const others = (await readWrongTries(email, ip)).filter((t) => t.id !== saved.id);
  const waitNow = await waitFor(others, email, ip);
  if (waitNow > 0) {
    await takeBack();
    return { ok: false, response: tooManyTries(waitNow) };
  }

  return { ok: true, passwordWasRight: takeBack };
}
