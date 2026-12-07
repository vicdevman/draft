import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth } from "@/shared/firebase-admin";
import { col, fromDoc } from "@/shared/store";
import type { UserProfile } from "@/shared/types";
import { SESSION_COOKIE } from "@/lib/session";

export type CurrentUser = UserProfile & { isAdmin: boolean };

const emailList = (value: string | undefined) =>
  (value ?? "").split(",").map((entry) => entry.trim().toLowerCase()).filter(Boolean);

export const isAdminEmail = (email: string) => emailList(process.env.ADMIN_EMAILS).includes(email.toLowerCase());

/** Closed beta: when SIGNUP_ALLOWLIST is set, only these emails or @domains may sign in. */
export function isAllowedEmail(email: string): boolean {
  const allow = emailList(process.env.SIGNUP_ALLOWLIST);
  if (!allow.length || isAdminEmail(email)) return true;
  const value = email.toLowerCase();
  return allow.some((entry) => (entry.startsWith("@") ? value.endsWith(entry) : value === entry));
}

export const getUser = cache(async (): Promise<CurrentUser | null> => {
  const session = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!session) return null;
  let uid: string;
  try {
    uid = (await adminAuth().verifySessionCookie(session, true)).uid;
  } catch {
    return null;
  }
  const user = fromDoc<UserProfile>(await col.users().doc(uid).get());
  if (!user || !isAllowedEmail(user.email)) return null;
  return { ...user, isAdmin: isAdminEmail(user.email) };
});

export async function requireUser(next = "/inbox"): Promise<CurrentUser> {
  const user = await getUser();
  if (!user) redirect(`/signin?next=${encodeURIComponent(next)}`);
  return user;
}
