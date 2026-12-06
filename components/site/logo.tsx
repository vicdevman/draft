import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  wordmark = true,
}: {
  className?: string;
  href?: string;
  wordmark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Draft home"
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-[10px] border border-border-strong bg-surface shadow-[0_1px_0_rgba(0,0,0,0.04)]"
      >
        <span className="font-serif text-[19px] leading-none tracking-[-0.02em] text-foreground">
          d<span className="text-primary">.</span>
        </span>
      </span>
      {wordmark ? (
        <span className="text-[17px] font-semibold tracking-[-0.03em] text-foreground">
          draft
        </span>
      ) : null}
    </Link>
  );
}
