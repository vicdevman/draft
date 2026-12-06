"use client";

import { useState } from "react";
import { Check, Loader2, Pause, Play } from "lucide-react";
import type { DeskStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DeskControls({
  status,
  className,
}: {
  status: DeskStatus;
  className?: string;
}) {
  const [paused, setPaused] = useState(status === "paused");
  const [running, setRunning] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  function runNow() {
    setRunning(true);
    setNote(null);
    window.setTimeout(() => {
      setRunning(false);
      setNote("Run queued. Scouting sources — the brief will land in your inbox.");
    }, 2200);
  }

  return (
    <div className={cn("flex flex-col items-start gap-2 sm:items-end", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={runNow}
          disabled={running || paused}
          className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {running ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Play className="size-3.5" />
          )}
          {running ? "Researching…" : "Run now"}
        </button>
        <button
          type="button"
          onClick={() => {
            setPaused((value) => !value);
            setNote(null);
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
        >
          {paused ? <Play className="size-3.5 text-success" /> : <Pause className="size-3.5" />}
          {paused ? "Resume desk" : "Pause desk"}
        </button>
      </div>
      <p
        className={cn(
          "flex min-h-4 items-center gap-1.5 text-[11px]",
          note ? "text-muted-foreground" : "text-faint-foreground",
        )}
        aria-live="polite"
      >
        {note ? <Check className="size-3 text-success" /> : null}
        {note ??
          (paused
            ? "Paused. No runs will be scheduled."
            : "Manual runs do not change the schedule.")}
      </p>
    </div>
  );
}
