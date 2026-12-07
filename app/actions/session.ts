"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth } from "@/shared/firebase-admin";
import { col } from "@/shared/store";
import { isValidTimezone } from "@/shared/schedule";
import type { UserProfile } from "@/shared/types";
import { isAllowedEmail } from "@/lib/server/auth";
import { SESSION_COOKIE } from "@/lib/session";

const MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;

export async function createSession(idToken: string, timezone: string): Promise<{ error: string } | { ok: true }> {
  try {
    const token = await adminAuth().verifyIdToken(idToken, true);
    if (!token.email || !token.email_verified) return { error: "Verify your email address first." };
    if (Date.now() / 1000 - token.auth_time > 300) return { error: "Please sign in again." };
    if (!isAllowedEmail(token.email)) {
      return { error: "Draft is in closed beta and this email is not on the list yet." };
    }

    const ref = col.users().doc(token.uid);
    if (!(await ref.get()).exists) {
      const profile: Omit<UserProfile, "id"> = {
        email: token.email,
        name: (token.name as string | undefined)?.slice(0, 60) || token.email.split("@")[0],
        timezone: isValidTimezone(timezone) ? timezone : "UTC",
        emailEnabled: true,
        createdAt: new Date().toISOString(),
      };
      await ref.set(profile);
    }

    const cookie = await adminAuth().createSessionCookie(idToken, { expiresIn: MAX_AGE_MS });
    (await cookies()).set(SESSION_COOKIE, cookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: MAX_AGE_MS / 1000,
    });
    return { ok: true };
  } catch (error) {
    console.error("createSession", error);
    return { error: "Sign-in failed. Please try again." };
  }
}

export async function signOut() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/");
}
