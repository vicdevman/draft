import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Globe2,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { SampleChip, StatusChip } from "@/components/app/status-chip";
import { DiscoverBrowser } from "@/components/desk/discover-browser";
import { getBriefsForDesk, getPublicDesks } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Discover" };

const openingSoon = [
  {
    title: "Independent Publishing",
    note: "What is actually working for writer-owned businesses — pricing, platforms, distribution.",
    curator: "In curation",
  },
  {
    title: "African Climate Finance",
    note: "Concessional capital, project pipelines, and the deals that reach financial close.",
    curator: "In curation",
  },
  {
    title: "Open Source Watch",
    note: "Maintainer turnover, licence changes, and the projects teams quietly depend on.",
    curator: "In curation",
  },
];

export default function DiscoverPage() {
  const publicDesks = getPublicDesks().filter((desk) => desk.status === "active");
  const featuredDesk =
    publicDesks.find((desk) => desk.slug === "african-fintech") ?? publicDesks[0];
  const featuredBrief = featuredDesk ? getBriefsForDesk(featuredDesk.id)[0] : undefined;

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="The directory"
        title="Subscribe to a desk"
        description="Someone sets the question and the standards. The agent does the reading. You get a brief that sounds like the person you trust, not a generic summary."
        actions={
          <Link
            href="/desks/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
          >
            <Plus className="size-3.5" />
            Build a desk
          </Link>
        }
      />

      {featuredDesk ? (
        <section className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Desk of the week
                </span>
                <span className="text-border-strong">·</span>
                <StatusChip status={featuredDesk.status} />
                {featuredDesk.isSample ? <SampleChip /> : null}
              </div>

              <h2 className="mt-3 text-balance font-serif text-[34px] leading-[1.04] tracking-[-0.025em] text-foreground sm:text-[42px]">
                {featuredDesk.title}
              </h2>
              <p className="mt-3 max-w-[52ch] text-pretty text-[13.5px] leading-relaxed text-muted-foreground">
                {featuredDesk.tagline}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="size-3.5 text-faint-foreground" />
                  {featuredDesk.cadenceLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5 text-faint-foreground" />
                  {featuredDesk.subscribers.toLocaleString()} subscribers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-faint-foreground" />
                  Reviewed before publish
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href={`/d/${featuredDesk.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
                >
                  View the desk
                  <ArrowUpRight className="size-3.5" />
                </Link>
                {featuredBrief ? (
                  <Link
                    href={`/b/${featuredBrief.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-background px-4 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
                  >
                    Read issue {featuredBrief.issueNumber}
                  </Link>
                ) : null}
              </div>
            </div>

            <div className="border-t border-border/70 bg-surface-sunken/50 p-6 sm:p-8 lg:border-l lg:border-t-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                Latest issue
              </p>
              {featuredBrief ? (
                <>
                  <p className="mt-3 font-serif text-[23px] leading-[1.15] text-foreground">
                    {featuredBrief.title}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
                    {featuredBrief.dek}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-[10.5px] text-faint-foreground">
                    <span>{featuredBrief.publishedLabel}</span>
                    <span>
                      {featuredBrief.readingTimeMin} min · {featuredBrief.sources.length} sources
                    </span>
                  </div>
                </>
              ) : (
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                  The first issue is being researched. Subscribe to receive it when it lands.
                </p>
              )}
            </div>
          </div>
        </section>
      ) : null}

      <DiscoverBrowser desks={publicDesks} />

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Opening soon
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Desks in curation. Public desks are reviewed before they enter the directory.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {openingSoon.map((desk) => (
            <div key={desk.title} className="rounded-xl border border-border bg-surface p-4">
              <div className="flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
                <Globe2 className="size-3 text-primary" />
                In curation
              </div>
              <p className="mt-2.5 text-[13px] font-semibold text-foreground">{desk.title}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">{desk.note}</p>
              <p className="mt-3 border-t border-border/70 pt-2.5 text-[10px] text-faint-foreground">
                {desk.curator}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-5 rounded-2xl border border-border bg-surface-sunken/50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-primary">
            <ShieldCheck className="size-3.5" />
            What public means here
          </p>
          <h2 className="mt-2 font-serif text-[26px] leading-tight text-foreground">
            A publication with a person behind it.
          </h2>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
            The curator sets the question and approves the issue. The agent does the reading. Your
            email is never shown to the curator, and unsubscribing takes one click.
          </p>
        </div>
        <Link
          href="/desks/new"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
        >
          Publish your own
          <ArrowRight className="size-3.5" />
        </Link>
      </section>
    </div>
  );
}
