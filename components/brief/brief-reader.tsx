import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { InitialsAvatar } from "@/components/app/initials-avatar";
import { SampleChip, StatusChip } from "@/components/app/status-chip";
import { BriefActions, BriefFeedback } from "@/components/brief/brief-actions";
import type { Brief, Desk } from "@/lib/types";

export function BriefReader({ brief, desk }: { brief: Brief; desk: Desk }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
      <article className="min-w-0">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/inbox"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Inbox
          </Link>
          <BriefActions title={brief.title} />
        </div>

        <header className="mt-8 border-b border-border/70 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
            <Link href={`/d/${desk.slug}`} className="text-primary hover:underline">
              {desk.title}
            </Link>
            <span className="text-border-strong">·</span>
            <span>Issue {brief.issueNumber}</span>
            {brief.isSample ? <SampleChip /> : null}
          </div>

          <h1 className="mt-4 text-balance font-serif text-[38px] leading-[1.04] tracking-[-0.025em] text-foreground sm:text-[52px]">
            {brief.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-pretty text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">
            {brief.dek}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[12px] text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <InitialsAvatar initials={desk.curator.initials} name={desk.curator.name} size="sm" />
              <span>
                By <span className="font-medium text-foreground">{desk.curator.name}</span>
              </span>
            </span>
            <span>{brief.publishedLabel}</span>
            <span>{brief.readingTimeMin} min read</span>
            <span>{brief.sources.length} sources</span>
            {brief.visibility === "public" ? (
              <StatusChip status="published" label="Public" />
            ) : (
              <StatusChip status="draft" label="Private" />
            )}
          </div>
        </header>

        {brief.curatorNote ? (
          <div className="mt-6 rounded-xl border border-border bg-surface-sunken/70 p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
              <Sparkles className="size-3 text-primary" />
              Curator&apos;s note
            </p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
              {brief.curatorNote}
            </p>
          </div>
        ) : null}

        <section className="mt-10">
          <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
            What changed
          </h2>
          <p className="brief-prose mt-3 text-pretty text-foreground/90">{brief.whatChanged}</p>
        </section>

        <div className="mt-10 space-y-10">
          {brief.items.map((item, index) => (
            <section key={item.id} className="scroll-mt-24">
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

        {brief.skipped?.length ? (
          <section className="mt-10 rounded-xl border border-border bg-surface-sunken/60 p-5">
            <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              What we skipped
            </h2>
            <ul className="mt-3 space-y-3">
              {brief.skipped.map((item) => (
                <li key={item.title} className="text-[13px] leading-relaxed">
                  <p className="font-medium text-foreground/80">{item.title}</p>
                  <p className="text-muted-foreground">{item.reason}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10 border-t border-border/70 pt-8">
          <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
            Sources
          </h2>
          <p className="mt-1 text-[12px] text-muted-foreground">
            {brief.sources.length} sources · read and audited before publish
          </p>
          <ul className="mt-4 space-y-3">
            {brief.sources.map((source) => (
              <li
                key={source.sid}
                id={`source-${source.sid}`}
                className="group scroll-mt-24 rounded-lg border border-transparent px-2 py-1.5 transition-colors hover:border-border hover:bg-surface"
              >
                <a href={source.url} className="flex items-start gap-3">
                  <span className="mt-0.5 rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-faint-foreground">
                    {source.sid}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium leading-snug text-foreground/85 group-hover:text-foreground">
                      {source.title}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] text-muted-foreground">
                      {source.publisher} · {source.publishedAt}
                    </span>
                  </span>
                  <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-faint-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 border-t border-border/70 pt-6">
          <BriefFeedback />
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              {desk.visibility === "public" ? "Follow this desk" : "Your desk"}
            </p>
            <p className="mt-1 font-serif text-[20px] text-foreground">
              {desk.visibility === "public"
                ? `Get ${desk.title} in your inbox.`
                : "This brief is private to you."}
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              {desk.visibility === "public"
                ? `${desk.cadenceLabel} · ${desk.subscribers.toLocaleString()} subscribers`
                : `Next run: ${desk.nextRunLabel}`}
            </p>
          </div>
          <Link
            href={desk.visibility === "public" ? `/d/${desk.slug}` : `/desks/${desk.id}`}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90 sm:mt-0"
          >
            {desk.visibility === "public" ? "Subscribe" : "Open desk studio"}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </article>

      {/* Sources rail */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-6">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              About this desk
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              <InitialsAvatar initials={desk.curator.initials} name={desk.curator.name} />
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-semibold text-foreground">
                  {desk.curator.name}
                </p>
                <p className="text-[11px] text-faint-foreground">{desk.curator.role}</p>
              </div>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
              {desk.curator.bio}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {desk.topics.slice(0, 3).map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              Evidence
            </p>
            <p className="mt-1.5 text-[12px] text-muted-foreground">
              {brief.sources.length} sources · {new Set(brief.sources.map((s) => s.publisher)).size}{" "}
              publishers
            </p>
            <div className="mt-3 space-y-2">
              {brief.sources.slice(0, 4).map((source) => (
                <a
                  key={source.sid}
                  href={`#source-${source.sid}`}
                  className="block border-l border-border pl-2 text-[11.5px] leading-snug text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <span className="font-mono text-[10px] text-faint-foreground">{source.sid}</span>{" "}
                  {source.title}
                </a>
              ))}
            </div>
            <a
              href="#source-S1"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-foreground/70 hover:text-foreground"
            >
              Full source list
              <ArrowUpRight className="size-3" />
            </a>
          </div>

          <p className="px-1 text-[10.5px] leading-relaxed text-faint-foreground">
            Researched and drafted with AI, reviewed by the curator. Sample content in this build.
          </p>
        </div>
      </aside>
    </div>
  );
}
