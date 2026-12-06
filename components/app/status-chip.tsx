import { cn } from "@/lib/utils";
import type { DeskStatus, RunStatus } from "@/lib/types";

type StatusValue = DeskStatus | RunStatus | "published" | "in_review";

const statusMap: Record<
  StatusValue,
  { label: string; dot: string; className: string }
> = {
  active: { label: "Active", dot: "bg-success", className: "text-foreground" },
  paused: { label: "Paused", dot: "bg-warning", className: "text-muted-foreground" },
  draft: { label: "Draft", dot: "bg-border-strong", className: "text-muted-foreground" },
  archived: { label: "Archived", dot: "bg-border-strong", className: "text-muted-foreground" },
  ready: { label: "Ready", dot: "bg-success", className: "text-foreground" },
  skipped: { label: "Quiet", dot: "bg-faint-foreground", className: "text-muted-foreground" },
  failed: { label: "Failed", dot: "bg-destructive", className: "text-destructive" },
  running: { label: "Running", dot: "bg-primary animate-pulse", className: "text-foreground" },
  published: { label: "Published", dot: "bg-primary", className: "text-foreground" },
  in_review: { label: "In review", dot: "bg-info", className: "text-muted-foreground" },
};

export function StatusChip({
  status,
  label,
  className,
}: {
  status: StatusValue;
  label?: string;
  className?: string;
}) {
  const config = statusMap[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2 py-0.5 text-[10.5px] font-medium",
        config.className,
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", config.dot)} />
      {label ?? config.label}
    </span>
  );
}

export function SampleChip() {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-surface-sunken px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-faint-foreground">
      Sample
    </span>
  );
}
