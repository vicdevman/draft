"use client";

import { useState } from "react";
import { Bookmark, Check, Link2, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function BriefActions({ title }: { title: string }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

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
      <button
        type="button"
        onClick={() => setSaved((value) => !value)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[12px] font-medium transition-colors hover:border-border-strong",
          saved ? "text-primary" : "text-muted-foreground",
        )}
        aria-pressed={saved}
      >
        {saved ? <Check className="size-3.5" /> : <Bookmark className="size-3.5" />}
        {saved ? "Saved" : "Save"}
      </button>
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
      >
        {copied ? <Link2 className="size-3.5" /> : <Share2 className="size-3.5" />}
        {copied ? "Copied" : "Share"}
      </button>
    </div>
  );
}

export function BriefFeedback() {
  const [rating, setRating] = useState<string | null>(null);

  const options = [
    { value: "useful", label: "Useful" },
    { value: "partial", label: "Sort of" },
    { value: "not_useful", label: "No" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-[12px] text-muted-foreground">Was this useful?</span>
      <div className="flex items-center gap-1.5">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setRating(option.value)}
            className={cn(
              "rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors",
              rating === option.value
                ? "border-primary bg-primary-soft text-foreground"
                : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      {rating ? (
        <span className="text-[11px] text-faint-foreground">
          Noted. This helps the desk learn.
        </span>
      ) : null}
    </div>
  );
}
