import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { InitialsAvatar } from "@/components/app/initials-avatar";
import { StatusChip } from "@/components/app/status-chip";
import { formatDate, initials } from "@/lib/format";
import type { Brief, Desk } from "@/shared/types";

export function BriefReader({
  brief,
  desk,
  back,
  actions,
  footer,
  timezone,
}: {
  brief: Brief;
  desk: Desk;
  back: { href: string; label: string };
  actions: React.ReactNode;
  footer: React.ReactNode;
  timezone?: string;
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
      <article className="min-w-0">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {back.label}
          </Link>
          {actions}
        </div>

        <header className="mt-8 border-b border-border/70 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
            <Link href={desk.visibility === "public" ? `/d/${desk.slug}` : `/desks/${desk.id}`} className="text-primary hover:underline">
              {desk.title}
            </Link>
            <span className="text-border-strong">·</span>
            <span>Issue {brief.issueNumber}</span>
          </div>

          <h1 className="mt-4 text-balance font-serif text-[38px] leading-[1.04] tracking-[-0.025em] text-foreground sm:text-[52px]">
            {brief.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-pretty text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">
            {brief.dek}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[12px] text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <InitialsAvatar initials={initials(brief.curatorName)} name={brief.curatorName} size="sm" />
              <span>
                By <span className="font-medium text-foreground">{brief.curatorName}</span>
              </span>
            </span>
            <span>{formatDate(brief.publishedAt ?? brief.createdAt, timezone)}</span>
            <span>{brief.readingTimeMin} min read</span>
            <span>{brief.sources.length} sources</span>
            {brief.status !== "published" ? (
              <StatusChip status={brief.status} />
            ) : desk.visibility === "public" ? (
              <StatusChip status="published" label="Public" />
            ) : (
              <StatusChip status="private" />
            )}
          </div>
        </header>

        <section className="mt-10">
          <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
            What changed
          </h2>
          <p className="brief-prose mt-3 text-pretty text-foreground/90">{brief.whatChanged}</p>
        </section>

        <div className="mt-10 space-y-10">
          {brief.items.map((item, index) => (
            <section key={item.heading} className="scroll-mt-24">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-faint-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-balance text-[21px] font-semibold leading-snug tracking-[-0.015em] text-foreground sm:text-[23px]">
                  {item.heading}
                </h2>
              </div>

              <p className="brief-prose mt-3 text-pretty text-foreground/85">{item.body}</p>

              <div className="mt-4 space-y-2 border-l-2 border-primary/40 pl-4">
                <p className="text-[13.5px] leading-relaxed text-foreground/80">
                  <span className="font-semibold text-foreground">Why it matters: </span>
                  {item.whyItMatters}
                </p>
                {item.watch ? (
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground/70">Watch: </span>
                    {item.watch}
                  </p>
                ) : null}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {item.sourceIds.map((sid) => (
                  <a
                    key={sid}
                    href={`#source-${sid}`}
                    className="inline-flex items-center rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-faint-foreground transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    {sid}
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>

        {brief.pattern ? (
          <section className="mt-12 border-t border-border/70 pt-8">
            <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              The pattern
            </h2>
            <p className="brief-prose mt-3 text-pretty font-serif text-[20px] leading-[1.5] text-foreground">
              {brief.pattern}
            </p>
          </section>
        ) : null}

        <section className="mt-10 border-t border-border/70 pt-8">
          <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
            Sources
          </h2>
          <p className="mt-1 text-[12px] text-muted-foreground">
            {brief.sources.length} sources cited
          </p>
          <ul className="mt-4 space-y-3">
            {brief.sources.map((source) => (
              <li
                key={source.sid}
                id={`source-${source.sid}`}
                className="group scroll-mt-24 rounded-lg border border-transparent px-2 py-1.5 transition-colors hover:border-border hover:bg-surface"
              >
                <a href={source.url} target="_blank" rel="noopener noreferrer nofollow" className="flex items-start gap-3">
                  <span className="mt-0.5 rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-faint-foreground">
                    {source.sid}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium leading-snug text-foreground/85 group-hover:text-foreground">
                      {source.title}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] text-muted-foreground">
                      {source.publisher} · {formatDate(source.publishedAt, timezone)}
                    </span>
                  </span>
                  <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-faint-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {footer}
      </article>

      {/* Sources rail */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-6">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">About this desk</p>
            <div className="mt-3 flex items-center gap-2.5">
              <InitialsAvatar initials={initials(brief.curatorName)} name={brief.curatorName} />
              <p className="truncate text-[12.5px] font-semibold text-foreground">{brief.curatorName}</p>
            </div>
            <p className="mt-3 text-[12px] italic leading-relaxed text-muted-foreground">&ldquo;{desk.intent}&rdquo;</p>
          </div>
          <p className="px-1 text-[10.5px] leading-relaxed text-faint-foreground">
            Researched and drafted with AI from the listed sources, then checked by a second AI pass. It can still be
            wrong: verify important facts at the source.
          </p>
        </div>
      </aside>
    </div>
  );
}
