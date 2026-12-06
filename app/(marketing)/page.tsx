import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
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
import { getDeskById, getLatestBriefs, getPublicDesks } from "@/lib/demo-data";

const steps = [
  {
    number: "01",
    title: "Ask a standing question",
    body: "Not a keyword. A sentence that captures what you are actually trying to know. The desk holds it.",
  },
  {
    number: "02",
    title: "Set the rhythm",
    body: "Daily, weekly, or weekdays. Choose the time and timezone. The desk runs whether you remember or not.",
  },
  {
    number: "03",
    title: "Read what cleared the bar",
    body: "Every brief leads with what changed, why it matters, and what to watch. Sources are inline.",
  },
  {
    number: "04",
    title: "Keep it private, or publish it",
    body: "Flip a desk public and it becomes a page anyone can subscribe to. Email, in-app, push.",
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
    title: "Sources on every claim.",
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
  { icon: CalendarClock, label: "Web push", note: "Opt-in, quiet by default" },
  { icon: Users, label: "Subscriptions", note: "One run, many readers" },
];

export default function HomePage() {
  const latestBriefs = getLatestBriefs().slice(0, 2);
  const publicDesks = getPublicDesks().filter(
    (desk) => desk.status === "active" && desk.subscribers > 0,
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              Plan phase · sample build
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
                href="/inbox"
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-[13.5px] font-semibold text-background transition-opacity hover:opacity-90"
              >
                Open the sample app
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/b/b_three_lagos_banks"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-[13.5px] font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Read a sample brief
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-[11.5px] text-faint-foreground">
              <Lock className="size-3" />
              Private by default. Public when it&apos;s good. No credit card.
            </p>
          </div>

          {/* Hero brief */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] border border-border/50 bg-surface/40" />
            <div className="relative rounded-2xl border border-border-strong bg-surface p-6 shadow-[0_30px_80px_-60px_rgba(50,35,20,0.6)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                  African Fintech
                </p>
                <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-faint-foreground">
                  Issue 24
                </span>
              </div>

              <h2 className="mt-4 text-balance font-serif text-[27px] leading-[1.08] tracking-[-0.02em] text-foreground">
                Three Lagos banks shipped the same API in eight days
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                What the convergence means for anyone building payments in Nigeria.
              </p>

              <div className="mt-5 space-y-3 border-t border-border/70 pt-4">
                {[
                  "The convergence nobody announced",
                  "The licensing change behind the timing",
                  "The float question",
                ].map((item, index) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-[10px] text-faint-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[12.5px] leading-snug text-foreground/80">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-[10.5px] text-faint-foreground">
                <span>6 min read · 5 sources · audited</span>
                <span className="inline-flex items-center gap-1 text-primary">
                  Read <ArrowUpRight className="size-3" />
                </span>
              </div>
            </div>

            <div className="relative mt-3 flex items-center gap-2 rounded-xl border border-border bg-surface/90 px-4 py-3">
              <span className="size-1.5 rounded-full bg-success" />
              <p className="text-[11.5px] text-muted-foreground">
                <span className="font-medium text-foreground">Quiet today:</span> Climate Capital
                skipped — only two independent sources cleared the bar.
              </p>
            </div>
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

      {/* Sample briefs */}
      <section className="border-y border-border/60 bg-surface/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
                What arrives
              </p>
              <h2 className="mt-3 font-serif text-[40px] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-[48px]">
                Short enough to read.
                <br />
                Specific enough to use.
              </h2>
            </div>
            <Link
              href="/inbox"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-foreground hover:text-primary"
            >
              Open the inbox
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {latestBriefs.map((brief, index) => {
              const desk = getDeskById(brief.deskId);
              if (!desk) return null;
              return (
                <BriefCard
                  key={brief.id}
                  brief={brief}
                  desk={desk}
                  unread={index === 0}
                />
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                "Every claim links to a numbered source",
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
                <span className="font-medium text-foreground">Quiet today.</span> 14 signals found,
                none cleared the bar.
              </p>
              <p className="pl-3.5 text-[10.5px] leading-relaxed text-faint-foreground">
                Best candidate scored 48/55 — press release only, no independent confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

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
                An expert sets the question and the standards. The agent does the reading. You get a
                brief that sounds like the person you trust, not a generic summary.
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
              <DeskCard key={desk.id} desk={desk} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section id="pricing" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
                Pricing
              </p>
              <h2 className="mt-3 text-balance font-serif text-[40px] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-[48px]">
                Free to start.
                <br />
                Cheap to keep.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                One private desk, weekly, is free. Pro adds daily desks, custom sources, and push.
                Creators publish public desks and keep the audience.
              </p>
              <p className="mt-4 text-[11.5px] text-faint-foreground">
                Billing is off during the plan phase. These are the target prices.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  name: "Free",
                  price: "$0",
                  note: "One private desk",
                  items: ["Weekly cadence", "5 items per brief", "Inbox + email", "30-day archive"],
                  accent: false,
                },
                {
                  name: "Pro",
                  price: "$9",
                  note: "For people who get paid to know",
                  items: ["5 private desks", "Daily cadence", "Custom sources", "Push + full archive"],
                  accent: true,
                },
                {
                  name: "Creator",
                  price: "$19",
                  note: "Publish a desk",
                  items: ["Unlimited public desks", "Subscriber analytics", "Approval workflow", "Paid desks later"],
                  accent: false,
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={
                    plan.accent
                      ? "relative rounded-2xl border border-primary/40 bg-surface p-5 shadow-[0_20px_50px_-40px_rgba(120,50,20,0.5)]"
                      : "rounded-2xl border border-border bg-surface p-5"
                  }
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-semibold text-foreground">{plan.name}</p>
                    {plan.accent ? (
                      <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                        Popular
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 font-serif text-[38px] leading-none text-foreground">
                    {plan.price}
                    <span className="ml-1 text-[12px] font-sans text-faint-foreground">/mo</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{plan.note}</p>
                  <ul className="mt-4 space-y-2">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[11.5px] text-foreground/75">
                        <Check className="mt-0.5 size-3 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
