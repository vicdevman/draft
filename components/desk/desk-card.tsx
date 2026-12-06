import Link from "next/link";
import { ArrowUpRight, CalendarClock, Users } from "lucide-react";
import { StatusChip } from "@/components/app/status-chip";
import type { Desk } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DeskCard({ desk, className }: { desk: Desk; className?: string }) {
  return (
    <Link
      href={`/desks/${desk.id}`}
      className={cn(
        "group flex min-h-[220px] flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_32px_-24px_rgba(50,35,20,0.45)]",
        className,
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              {desk.visibility === "public" ? "Public desk" : "Private desk"}
            </p>
            <h3 className="mt-1.5 truncate text-[16px] font-semibold tracking-[-0.015em] text-foreground">
              {desk.title}
            </h3>
          </div>
          <StatusChip status={desk.status} />
        </div>

        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          {desk.tagline}
        </p>
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="size-3.5 text-faint-foreground" />
            {desk.cadenceLabel}
          </span>
          {desk.visibility === "public" ? (
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5 text-faint-foreground" />
              {desk.subscribers > 0
                ? `${desk.subscribers.toLocaleString()} subscribers`
                : "New desk"}
            </span>
          ) : (
            <span className="text-faint-foreground">Only you</span>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border/70 pt-3 text-[11.5px]">
          <span className="text-faint-foreground">
            {desk.status === "paused" ? "Paused" : `Next: ${desk.nextRunLabel}`}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-foreground opacity-0 transition-opacity group-hover:opacity-100">
            Open studio
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
