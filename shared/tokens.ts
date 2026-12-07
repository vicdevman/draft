import { createHmac, timingSafeEqual } from "node:crypto";

/** Signed unsubscribe tokens. `scope` is a desk id, or "all" for every email. */
function secret(): string {
  const value = process.env.APP_SECRET;
  if (!value || value.length < 16) throw new Error("APP_SECRET must be set (16+ characters)");
  return value;
}

const sign = (payload: string) =>
  createHmac("sha256", secret()).update(payload).digest("base64url");

export function createUnsubscribeToken(userId: string, scope: string): string {
  const payload = Buffer.from(JSON.stringify([userId, scope])).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readUnsubscribeToken(token: string): { userId: string; scope: string } | null {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  const [userId, scope] = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  return { userId, scope };
}
