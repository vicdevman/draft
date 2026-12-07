"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { buttonClass, type ButtonVariant } from "@/lib/button-class";
import { cn } from "@/lib/utils";
import type { ActionResult } from "@/app/actions/desks";

/** Runs a server action with pending state, optional confirmation and inline errors. */
export function ActionButton({
  action,
  children,
  variant,
  className,
  confirm,
  disabled,
}: {
  action: () => Promise<ActionResult | void>;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  confirm?: string;
  disabled?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<ActionResult | null>(null);

  return (
    <span className="inline-flex flex-col gap-1.5">
      <button
        type="button"
        disabled={pending || disabled}
        className={buttonClass(variant, className)}
        onClick={() => {
          if (confirm && !window.confirm(confirm)) return;
          startTransition(async () => setResult((await action()) ?? null));
        }}
      >
        {pending ? <Loader2 className="size-3.5 animate-spin" /> : null}
        {children}
      </button>
      {result?.error || result?.notice ? (
        <span aria-live="polite" className={cn("max-w-xs text-[11px]", result.error ? "text-destructive" : "text-muted-foreground")}>
          {result.error ?? result.notice}
        </span>
      ) : null}
    </span>
  );
}
