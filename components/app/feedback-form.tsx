"use client";

import { useState, useTransition } from "react";
import { usePathname } from "next/navigation";
import { submitFeedback } from "@/app/actions/reader";
import { buttonClass } from "@/lib/button-class";

export function FeedbackForm() {
  const pathname = usePathname();
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <form
      id="feedback"
      className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5"
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(async () => {
          const result = await submitFeedback({ briefId: null, rating: null, comment, page: pathname });
          setMessage(result.error ?? result.notice ?? null);
          if (!result.error) setComment("");
        });
      }}
    >
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">Beta feedback</p>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
        minLength={3}
        maxLength={2000}
        rows={4}
        aria-label="Feedback"
        placeholder="What is broken, confusing, or missing?"
        className="mt-3 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-[13px] outline-none focus:border-ring"
      />
      <div className="mt-3 flex items-center gap-3">
        <button type="submit" disabled={pending} className={buttonClass()}>Send feedback</button>
        {message ? <span aria-live="polite" className="text-[12px] text-muted-foreground">{message}</span> : null}
      </div>
    </form>
  );
}
