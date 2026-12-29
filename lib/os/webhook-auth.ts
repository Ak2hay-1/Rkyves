import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/** Compares two secrets without giving away, through timing, how much of a guess was right. */
export function secretsMatch(given: string, expected: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(given), digest(expected));
}

/** True only for the `Authorization: Bearer …` header that carries this secret. */
export function hasBearerSecret(authorization: string | null, secret: string | undefined) {
  if (!secret || !authorization) return false;
  return secretsMatch(authorization, `Bearer ${secret}`);
}

/**
 * Razorpay signs the exact bytes of each webhook message: the `x-razorpay-signature`
 * header is the hex HMAC-SHA256 of the body, made with the webhook's own secret.
 */
export function isRazorpaySignature(rawBody: Buffer, signature: string | null, secret: string) {
  if (!signature || !/^[0-9a-f]{64}$/i.test(signature)) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest();
  return timingSafeEqual(Buffer.from(signature, "hex"), expected);
}
