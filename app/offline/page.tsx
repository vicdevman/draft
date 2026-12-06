import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff } from "lucide-react";
import { Logo } from "@/components/site/logo";

export const metadata: Metadata = { title: "Offline" };

export default function OfflinePage() {
  return (
    <div className="paper flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-5xl items-center px-5 py-5 sm:px-8">
        <Logo href="/inbox" />
      </div>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-start justify-center px-5 pb-24 sm:px-8">
        <span className="flex size-10 items-center justify-center rounded-full border border-border bg-surface">
          <WifiOff className="size-4 text-primary" />
        </span>
        <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
          Offline
        </p>
        <h1 className="mt-2 text-balance font-serif text-[40px] leading-[1.02] tracking-[-0.03em] text-foreground">
          Your last briefs are still here.
        </h1>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
          Draft can show cached briefs without a connection. New runs, saved items, and delivery
          settings will sync when you are back online.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link
            href="/inbox"
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
          >
            Open the inbox
          </Link>
          <Link
            href="/desks"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
          >
            My desks
          </Link>
        </div>
      </main>
    </div>
  );
}
