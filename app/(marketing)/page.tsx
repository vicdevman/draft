import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileSearch,
  Globe2,
  Inbox,
  Lock,
  Mail,
  Quote,
  Rss,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { BriefCard } from "@/components/brief/brief-card";
import { DeskCard } from "@/components/desk/desk-card";
import { getDeskBriefs, getPublicDesks } from "@/lib/server/data";
import type { Brief, Desk } from "@/shared/types";

const steps = [
  {
    number: "01",
    title: "Ask a standing question",
    body: "Not a keyword. A sentence that captures what you are actually trying to know. The desk holds it.",
  },
  {
    number: "02",
    title: "Set the rhythm",
    body: "Daily, weekdays, or weekly. Choose the time and timezone. The desk runs whether you remember or not.",
  },
  {
    number: "03",
    title: "Read what cleared the bar",
    body: "Every brief leads with what changed, why it matters, and what to watch, with its sources.",
  },
  {
    number: "04",
    title: "Keep it private, or publish it",
    body: "Flip a desk public and it becomes a page anyone can subscribe to, in-app and by email.",
  },
];

const features = [
  {
    icon: FileSearch,
    title: "It reads the web. You read the brief.",
    body: "Scout, harvest, and audit. The writer never browses, so it cannot invent a fact and dress it as retrieved.",
  },
  {
    icon: ShieldCheck,
    title: "Sources on every item.",
    body: "A separate audit pass checks the draft against the evidence pack. Unsupported claims are cut, not softened.",
  },
  {
    icon: Globe2,
    title: "Private by default. Public when it's good.",
    body: "One object, two lives. A personal research desk becomes a publication with a single toggle.",
  },
];

const channels = [
  { icon: Inbox, label: "In-app inbox", note: "The canonical record" },
  { icon: Mail, label: "Email digest", note: "One calm email, not twelve" },
  { icon: Users, label: "Subscriptions", note: "One run, many readers" },
];

export const dynamic = "force-dynamic";

/** Real published public briefs. The landing page still renders if the database is unreachable. */
async function showcase(): Promise<{ desks: Desk[]; briefs: Brief[] }> {
  try {
    const desks = (await getPublicDesks()).filter((desk) => desk.issueCount > 0).slice(0, 4);
    const briefs = (await Promise.all(desks.map((desk) => getDeskBriefs(desk.id, 5))))
      .flatMap((list) => list.filter((brief) => brief.status === "published").slice(0, 1))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 2);
    return { desks, briefs };
  } catch (error) {
    console.error("landing_showcase", error);
    return { desks: [], briefs: [] };
  }
}

export default async function HomePage() {
  const { desks: publicDesks, briefs: latestBriefs } = await showcase();
  const featured = latestBriefs[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              Open beta
            </p>

            <h1 className="mt-6 text-balance font-serif text-[54px] leading-[0.98] tracking-[-0.03em] text-foreground sm:text-[78px]">
              The internet,
              <br />
              <span className="italic text-primary">on your desk.</span>
            </h1>

            <p className="mt-6 max-w-[54ch] text-pretty text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">
              Draft holds a standing question and files a brief on schedule — researched across the
              web, cited line by line, and honest enough to skip a quiet day. Keep it private, or
              publish it and let people subscribe.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/desks/new"
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-[13.5px] font-semibold text-background transition-opacity hover:opacity-90"
              >
                Build your first desk
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/discover"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-[13.5px] font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Browse public desks
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-[11.5px] text-faint-foreground">
              <Lock className="size-3" />
              Private by default. Free during beta.
            </p>
          </div>

          {/* Latest real public brief, or the shape every brief takes */}
          <div className="rounded-2xl border border-border-strong bg-surface p-6 shadow-[0_30px_80px_-60px_rgba(50,35,20,0.6)]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              {featured ? `${featured.deskTitle} · Issue ${featured.issueNumber}` : "What a brief contains"}
            </p>
            <h2 className="mt-4 text-balance font-serif text-[27px] leading-[1.08] tracking-[-0.02em] text-foreground">
              {featured ? featured.title : "One question. A short answer you can check."}
            </h2>
            <div className="mt-5 space-y-3 border-t border-border/70 pt-4">
              {(featured
                ? featured.items.slice(0, 3).map((item) => item.heading)
                : ["What changed since the last issue", "Why each item matters to your question", "The sources behind every item"]
              ).map((item, index) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[10px] text-faint-foreground">{String(index + 1).padStart(2, "0")}</span>
                  <p className="text-[12.5px] leading-snug text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
            {featured ? (
              <Link href={`/b/${featured.id}`} className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-[11px] text-faint-foreground">
                <span>{featured.readingTimeMin} min read · {featured.sources.length} sources</span>
                <span className="inline-flex items-center gap-1 text-primary">Read <ArrowUpRight className="size-3" /></span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="border-b border-border/60">
        <div className="mx-auto grid w-full max-w-6xl divide-y divide-border/60 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {features.map((feature) => (
            <div key={feature.title} className="py-7 md:px-6 md:first:pl-0 md:last:pr-0">
              <feature.icon className="size-4 text-primary" />
              <h3 className="mt-3 text-[14px] font-semibold tracking-[-0.01em] text-foreground">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              How it works
            </p>
            <h2 className="mt-3 text-balance font-serif text-[40px] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-[52px]">
              A desk, not a feed.
            </h2>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
              A feed is optimized for time spent. A desk is optimized for closure. You define the
              question once; it does the reading, the sorting, and the refusing.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="bg-surface p-5 sm:p-6">
                <span className="font-mono text-[10px] text-primary">{step.number}</span>
                <h3 className="mt-3 text-[14px] font-semibold tracking-[-0.01em] text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery */}
      <section className="border-y border-border/60 bg-surface/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">What arrives</p>
          <h2 className="mt-3 font-serif text-[40px] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-[48px]">
            Short enough to read.
            <br />
            Specific enough to use.
          </h2>
          {latestBriefs.length ? (
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              {latestBriefs.map((brief) => (
                <BriefCard key={brief.id} brief={brief} />
              ))}
            </div>
          ) : null}

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((channel) => (
              <div
                key={channel.label}
                className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
              >
                <channel.icon className="mt-0.5 size-4 text-primary" />
                <div>
                  <p className="text-[12.5px] font-semibold text-foreground">{channel.label}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{channel.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              The trust contract
            </p>
            <h2 className="mt-3 text-balance font-serif text-[40px] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-[48px]">
              An empty brief is a feature.
            </h2>
            <p className="mt-4 max-w-[60ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">
              The writer model has no internet access. It only sees the evidence pack assembled
              before it writes. A separate audit pass checks every claim and cuts what the sources
              do not support. If nothing clears the bar, the desk says so.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Retrieval and writing are separate calls",
                "Every item links to numbered sources",
                "A fresh context audits the draft",
                "The desk can skip — and says why",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <p className="text-[12.5px] leading-relaxed text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <Quote className="size-5 text-primary" />
            <p className="mt-4 font-serif text-[22px] leading-[1.35] text-foreground">
              &ldquo;Silence with a reason reads as a working system. Silence alone reads as
              broken.&rdquo;
            </p>
            <p className="mt-4 border-t border-border/70 pt-4 text-[11px] uppercase tracking-[0.14em] text-faint-foreground">
              The design rule for skipped runs
            </p>
            <div className="mt-5 space-y-2 rounded-xl border border-border bg-surface-sunken/60 p-3">
              <p className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-faint-foreground" />
                <span className="font-medium text-foreground">Quiet runs</span> are recorded with the reason.
              </p>
            </div>
          </div>
        </div>
      </section>

      {publicDesks.length ? (
      <>
      {/* Public desks */}
      <section className="border-y border-border/60 bg-surface/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
                Public desks
              </p>
              <h2 className="mt-3 font-serif text-[40px] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-[48px]">
                Subscribe to someone&apos;s taste.
              </h2>
              <p className="mt-3 max-w-[58ch] text-[14px] leading-relaxed text-muted-foreground">
                A curator sets the question and the standards. The desk does the reading. You get the brief.
              </p>
            </div>
            <Link
              href="/discover"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-foreground hover:text-primary"
            >
              Browse all desks
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {publicDesks.map((desk) => (
              <DeskCard key={desk.id} desk={desk} href={`/d/${desk.slug}`} />
            ))}
          </div>
        </div>
      </section>

      </>
      ) : null}

      {/* CTA */}
      <section className="border-t border-border/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:px-8 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-primary">
              <Sparkles className="size-3.5" />
              Start with a question
            </p>
            <h2 className="mt-3 max-w-[28ch] text-balance font-serif text-[34px] leading-[1.05] tracking-[-0.02em] text-foreground sm:text-[40px]">
              What should your desk watch?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/desks/new"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-[13px] font-semibold text-background transition-opacity hover:opacity-90"
            >
              Build a desk
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-[13px] font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Browse desks
              <Rss className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
