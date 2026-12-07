"use client";

import { useEffect, useState, useTransition } from "react";
import { Bookmark, Check, Link2, Share2 } from "lucide-react";
import { markRead, setSaved, submitFeedback } from "@/app/actions/reader";
import type { FeedbackRating } from "@/shared/types";
import { cn } from "@/lib/utils";

const chip =
  "inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground disabled:opacity-50";

export function MarkRead({ briefId }: { briefId: string }) {
  useEffect(() => {
    void markRead(briefId);
  }, [briefId]);
  return null;
}

export function BriefActions({
  briefId,
  title,
  signedIn,
  initialSaved,
  shareable,
}: {
  briefId: string;
  title: string;
  signedIn: boolean;
  initialSaved: boolean;
  shareable: boolean;
}) {
  const [saved, setSavedState] = useState(initialSaved);
  const [copied, setCopied] = useState(false);
  const [pending, startTransition] = useTransition();

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // fall through to copy
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex items-center gap-1.5">
      {signedIn ? (
        <button
          type="button"
          disabled={pending}
          aria-pressed={saved}
          className={cn(chip, saved && "text-primary")}
          onClick={() =>
            startTransition(async () => {
              await setSaved(briefId, !saved);
              setSavedState(!saved);
            })
          }
        >
          {saved ? <Check className="size-3.5" /> : <Bookmark className="size-3.5" />}
          {saved ? "Saved" : "Save"}
        </button>
      ) : null}
      {shareable ? (
        <button type="button" onClick={share} className={chip}>
          {copied ? <Link2 className="size-3.5" /> : <Share2 className="size-3.5" />}
          {copied ? "Copied" : "Share"}
        </button>
      ) : null}
    </div>
  );
}

const ratings: { value: FeedbackRating; label: string }[] = [
  { value: "useful", label: "Useful" },
  { value: "partial", label: "Sort of" },
  { value: "not_useful", label: "No" },
];

export function BriefFeedback({
  briefId,
  initialRating,
  initialComment,
}: {
  briefId: string;
  initialRating: FeedbackRating | null;
  initialComment: string;
}) {
  const [rating, setRating] = useState(initialRating);
  const [comment, setComment] = useState(initialComment);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const send = (next: FeedbackRating | null) =>
    startTransition(async () => {
      const result = await submitFeedback({ briefId, rating: next, comment, page: `/b/${briefId}` });
      setMessage(result.error ?? result.notice ?? null);
    });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[12px] text-muted-foreground">Was this useful?</span>
        {ratings.map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={pending}
            aria-pressed={rating === option.value}
            onClick={() => {
              setRating(option.value);
              send(option.value);
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors",
              rating === option.value
                ? "border-primary bg-primary-soft text-foreground"
                : "border-border bg-surface text-muted-foreground hover:border-border-strong",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      {rating ? (
        <div className="flex flex-col gap-2 sm:flex-row">
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="What was missing, wrong or most useful? (optional)"
            aria-label="Feedback comment"
            rows={2}
            maxLength={2000}
            className="flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-[12.5px] outline-none focus:border-border-strong"
          />
          <button type="button" disabled={pending} onClick={() => send(rating)} className={cn(chip, "self-start")}>
            Send note
          </button>
        </div>
      ) : null}
      {message ? <p aria-live="polite" className="text-[11px] text-faint-foreground">{message}</p> : null}
    </div>
  );
}
