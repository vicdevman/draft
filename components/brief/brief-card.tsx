import Link from "next/link";
import { ArrowRight, Clock, FileText, Lock } from "lucide-react";
import { StatusChip } from "@/components/app/status-chip";
import { formatDate, plural } from "@/lib/format";
import type { Brief } from "@/shared/types";
import { cn } from "@/lib/utils";

export function BriefCard({
  brief,
  timezone,
  isPrivate,
  unread,
  className,
}: {
  brief: Brief;
  timezone?: string;
  isPrivate?: boolean;
  unread?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group rounded-2xl border border-border bg-surface p-5 transition-all duration-150 hover:border-border-strong sm:p-6",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-faint-foreground">
        <span className="text-primary">{brief.deskTitle}</span>
        <span className="text-border-strong">·</span>
        <span>Issue {brief.issueNumber}</span>
        <span className="text-border-strong">·</span>
        <span>{formatDate(brief.publishedAt ?? brief.createdAt, timezone)}</span>
        {brief.status !== "published" ? <StatusChip status={brief.status} /> : null}
        {isPrivate ? (
          <span className="inline-flex items-center gap-1 normal-case tracking-normal">
            <Lock className="size-3" />
            Private
          </span>
        ) : null}
        {unread ? (
          <span className="ml-auto flex items-center gap-1.5 normal-case tracking-normal text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Unread
          </span>
        ) : null}
      </div>

      <Link href={`/b/${brief.id}`} className="mt-3 block">
        <h2 className="text-balance font-serif text-[25px] leading-[1.12] tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary sm:text-[28px]">
          {brief.title}
        </h2>
        <p className="mt-2 line-clamp-2 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{brief.dek}</p>
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <FileText className="size-3.5 text-faint-foreground" />
          {plural(brief.items.length, "item")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5 text-faint-foreground" />
          {brief.readingTimeMin} min read
        </span>
        <span>{plural(brief.sources.length, "source")}</span>
        <Link href={`/b/${brief.id}`} className="ml-auto inline-flex items-center gap-1 font-semibold text-foreground">
          Read
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
