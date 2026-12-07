"use client";

import { useState } from "react";
import Link from "next/link";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  type User,
} from "firebase/auth";
import { Loader2 } from "lucide-react";
import { createSession } from "@/app/actions/session";
import { buttonClass } from "@/lib/button-class";
import { clientAuth } from "@/lib/firebase-client";

type Mode = "signin" | "signup" | "reset";

const messages: Record<string, string> = {
  "auth/invalid-credential": "Wrong email or password.",
  "auth/email-already-in-use": "That email already has an account. Sign in instead.",
  "auth/weak-password": "Use a password with at least 6 characters.",
  "auth/popup-closed-by-user": "The Google window was closed.",
  "auth/too-many-requests": "Too many attempts. Wait a moment and try again.",
};

const field = "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-[13.5px] outline-none focus:border-ring";

export function SignInForm({ next }: { next: string }) {
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function finish(user: User) {
    const result = await createSession(await user.getIdToken(true), Intl.DateTimeFormat().resolvedOptions().timeZone);
    if ("error" in result) setError(result.error);
    else window.location.assign(next);
  }

  async function attempt(task: () => Promise<void>) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await task();
    } catch (cause) {
      const code = (cause as { code?: string }).code ?? "";
      setError(messages[code] ?? "That did not work. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    void attempt(async () => {
      const auth = clientAuth();
      if (mode === "reset") {
        await sendPasswordResetEmail(auth, email);
        setNotice("If that email has an account, a reset link is on its way.");
        return;
      }
      if (mode === "signup") {
        const { user } = await createUserWithEmailAndPassword(auth, email, password);
        if (name.trim()) await updateProfile(user, { displayName: name.trim() });
        await sendEmailVerification(user);
        setMode("signin");
        setNotice("Check your inbox, click the verification link, then sign in here.");
        return;
      }
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      if (!user.emailVerified) {
        await sendEmailVerification(user).catch(() => undefined);
        setNotice("Your email is not verified yet. Use the link we sent, then sign in again.");
        return;
      }
      await finish(user);
    });
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        disabled={busy}
        onClick={() => attempt(async () => finish((await signInWithPopup(clientAuth(), new GoogleAuthProvider())).user))}
        className={buttonClass("secondary", "w-full py-3")}
      >
        Continue with Google
      </button>

      <p className="text-center text-[11px] uppercase tracking-[0.14em] text-faint-foreground">or with email</p>

      <form onSubmit={submit} className="space-y-3">
        {mode === "signup" ? (
          <input className={field} required placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        ) : null}
        <input className={field} type="email" required placeholder="you@example.com" aria-label="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {mode !== "reset" ? (
          <input
            className={field}
            type="password"
            required
            minLength={6}
            placeholder="Password"
            aria-label="Password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        ) : null}
        <button type="submit" disabled={busy} className={buttonClass("primary", "w-full py-3")}>
          {busy ? <Loader2 className="size-3.5 animate-spin" /> : null}
          {mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
        </button>
      </form>

      {error ? <p role="alert" className="text-[12.5px] text-destructive">{error}</p> : null}
      {notice ? <p aria-live="polite" className="text-[12.5px] text-foreground">{notice}</p> : null}

      <div className="flex flex-wrap justify-between gap-2 text-[12px] text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={() => setMode(mode === "signup" ? "signin" : "signup")}>
          {mode === "signup" ? "I already have an account" : "Create an account"}
        </button>
        <button type="button" className="hover:text-foreground" onClick={() => setMode(mode === "reset" ? "signin" : "reset")}>
          {mode === "reset" ? "Back to sign in" : "Forgot password?"}
        </button>
      </div>

      <p className="border-t border-border/70 pt-4 text-[11px] leading-relaxed text-faint-foreground">
        By continuing you agree to the <Link href="/terms" className="underline">terms</Link> and{" "}
        <Link href="/privacy" className="underline">privacy notice</Link>.
      </p>
    </div>
  );
}
