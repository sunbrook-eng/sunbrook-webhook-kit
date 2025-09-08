import crypto from "node:crypto";

export function computeDigest(rawBody: string, secret: string, timestampSec: number): string {
  const payload = `${timestampSec}.${rawBody}`;
  return crypto.createHmac("sha256", secret).update(payload, "utf8").digest("hex");
}

export function verifySignature(
  rawBody: string,
  providedHex: string,
  secret: string,
  timestampSec: number,
  toleranceSec = 300,
  nowSec = Math.floor(Date.now() / 1000),
): boolean {
  if (Math.abs(nowSec - timestampSec) > toleranceSec) return false;
  const expected = Buffer.from(computeDigest(rawBody, secret, timestampSec), "hex");
  const provided = Buffer.from(providedHex, "hex");
  if (expected.length !== provided.length) return false;
  return crypto.timingSafeEqual(expected, provided);
}
