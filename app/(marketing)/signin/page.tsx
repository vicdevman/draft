import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/auth/sign-in-form";
import { getUser } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const raw = (await searchParams).next ?? "/inbox";
  // Same-origin paths only.
  const next = /^\/(?![/\\])/.test(raw) ? raw : "/inbox";
  if (await getUser()) redirect(next);

  return (
    <div className="mx-auto w-full max-w-sm px-5 py-16">
      <h1 className="font-serif text-[40px] leading-tight tracking-[-0.025em]">Open your desk.</h1>
      <p className="mb-8 mt-2 text-[13px] text-muted-foreground">Sign in or create a free beta account.</p>
      <SignInForm next={next} />
    </div>
  );
}
