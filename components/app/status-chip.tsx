import { cn } from "@/lib/utils";
import type { BriefStatus, DeskStatus, RunStatus } from "@/shared/types";

type StatusValue = DeskStatus | RunStatus | BriefStatus | "private";

const statusMap: Record<
  StatusValue,
  { label: string; dot: string; className: string }
> = {
  active: { label: "Active", dot: "bg-success", className: "text-foreground" },
  paused: { label: "Paused", dot: "bg-warning", className: "text-muted-foreground" },
  private: { label: "Private", dot: "bg-border-strong", className: "text-muted-foreground" },
  queued: { label: "Queued", dot: "bg-primary animate-pulse", className: "text-foreground" },
  rejected: { label: "Rejected", dot: "bg-border-strong", className: "text-muted-foreground" },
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
