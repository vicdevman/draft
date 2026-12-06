import Link from "next/link";
import { ArrowRight, Clock, FileText, Lock } from "lucide-react";
import { SampleChip } from "@/components/app/status-chip";
import type { Brief, Desk } from "@/lib/types";
import { cn } from "@/lib/utils";

export function BriefCard({
  brief,
  desk,
  className,
  unread,
}: {
  brief: Brief;
  desk: Pick<Desk, "title" | "visibility">;
  className?: string;
  unread?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative rounded-2xl border border-border bg-surface p-5 transition-all duration-150 hover:border-border-strong sm:p-6",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-faint-foreground">
        <span className="text-primary">{desk.title}</span>
        <span className="text-border-strong">·</span>
        <span>Issue {brief.issueNumber}</span>
        <span className="text-border-strong">·</span>
        <span>{brief.publishedLabel}</span>
        {brief.isSample ? <SampleChip /> : null}
        {brief.visibility === "private" ? (
          <span className="inline-flex items-center gap-1 normal-case tracking-normal text-faint-foreground">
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
        <p className="mt-2 line-clamp-2 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
          {brief.dek}
        </p>
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <FileText className="size-3.5 text-faint-foreground" />
          {brief.items.length} items
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5 text-faint-foreground" />
          {brief.readingTimeMin} min read
        </span>
        <span>{brief.sources.length} sources</span>
        <Link
          href={`/b/${brief.id}`}
          className="ml-auto inline-flex items-center gap-1 font-semibold text-foreground opacity-70 transition-opacity group-hover:opacity-100"
        >
          Read
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
