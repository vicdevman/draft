import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarClock,
  Check,
  Clock,
  FileText,
  Globe2,
  Lock,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { SampleChip, StatusChip } from "@/components/app/status-chip";
import { BriefCard } from "@/components/brief/brief-card";
import { DeskControls } from "@/components/desk/desk-controls";
import { getBriefsForDesk, getDeskById, getRunsForDesk } from "@/lib/demo-data";

type PageProps = { params: Promise<{ id: string }> };

export const instant = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const desk = getDeskById(id);
  return { title: desk ? `${desk.title} · Studio` : "Desk not found" };
}

const deliveryChannels = [
  { key: "inApp", label: "In-app inbox", icon: FileText },
  { key: "email", label: "Email digest", icon: Mail },
  { key: "push", label: "Web push", icon: CalendarClock },
] as const;

export default async function DeskStudioPage({ params }: PageProps) {
  const { id } = await params;
  const desk = getDeskById(id);
  if (!desk) notFound();

  const deskBriefs = getBriefsForDesk(desk.id);
  const deskRuns = getRunsForDesk(desk.id);
  const latest = deskBriefs[0];

  return (
    <div className="space-y-8">
      <Link
        href="/desks"
        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        All desks
      </Link>

      <header className="flex flex-col gap-6 border-b border-border/70 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">
              {desk.visibility === "public" ? "Public desk" : "Private desk"}
            </span>
            <span className="text-border-strong">·</span>
            <StatusChip status={desk.status} />
            {desk.isSample ? <SampleChip /> : null}
          </div>

          <h1 className="mt-3 text-balance font-serif text-[40px] leading-[1.02] tracking-[-0.03em] text-foreground sm:text-[52px]">
            {desk.title}
          </h1>
          <p className="mt-3 max-w-[58ch] text-pretty text-[14px] leading-relaxed text-muted-foreground">
            {desk.tagline}
          </p>
        </div>

        <DeskControls status={desk.status} />
      </header>

      <section className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Cadence", value: desk.cadenceShort, note: desk.cadenceLabel },
          { label: "Next run", value: desk.status === "paused" ? "Paused" : desk.nextRunLabel, note: "Africa/Lagos" },
          { label: "Briefs", value: String(desk.briefCount), note: desk.briefCount ? `Last: ${desk.lastRun}` : "First run pending" },
          {
            label: desk.visibility === "public" ? "Subscribers" : "Audience",
            value:
              desk.visibility === "public"
                ? desk.subscribers > 0
                  ? desk.subscribers.toLocaleString()
                  : "New desk"
                : "Only you",
            note:
              desk.visibility === "public"
                ? desk.subscribers > 0
                  ? "Public identity hidden"
                  : "Share the public page"
                : "Never discoverable",
          },
        ].map((stat) => (
          <div key={stat.label} className="bg-surface px-4 py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-faint-foreground">
              {stat.label}
            </p>
            <p className="mt-1 truncate text-[13.5px] font-semibold text-foreground">{stat.value}</p>
            <p className="mt-0.5 truncate text-[10.5px] text-faint-foreground">{stat.note}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_304px]">
        <div className="min-w-0 space-y-8">
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
                The standing question
              </p>
              <span className="inline-flex items-center gap-1 text-[10.5px] text-faint-foreground">
                <Sparkles className="size-3 text-primary" />
                Holds every run
              </span>
            </div>
            <p className="mt-3 max-w-[62ch] font-serif text-[23px] leading-[1.35] text-foreground">
              &ldquo;{desk.intent}&rdquo;
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-border/70 pt-4">
              {desk.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-border bg-background px-2 py-0.5 text-[10.5px] text-muted-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
                  Latest brief
                </p>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  {latest
                    ? `Issue ${latest.issueNumber} · ${latest.publishedLabel}`
                    : "No brief has been filed yet."}
                </p>
              </div>
              {deskBriefs.length > 1 ? (
                <Link
                  href="#runs"
                  className="text-[11.5px] font-medium text-muted-foreground hover:text-foreground"
                >
                  {deskBriefs.length} in archive
                </Link>
              ) : null}
            </div>

            <div className="mt-3">
              {latest ? (
                <BriefCard brief={latest} desk={desk} />
              ) : (
                <div className="rounded-2xl border border-dashed border-border-strong bg-surface/50 p-8">
                  <p className="font-serif text-[22px] text-foreground">Nothing filed yet.</p>
                  <p className="mt-1 max-w-md text-[12.5px] leading-relaxed text-muted-foreground">
                    This desk has not completed a run. Start one now, or wait for the next scheduled
                    slot. If the evidence is thin, the first result will be a quiet run with a reason.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section id="runs" className="scroll-mt-24">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
                  Run history
                </p>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  Every run, including the quiet ones. That is the point.
                </p>
              </div>
              <span className="hidden text-[11px] text-faint-foreground sm:block">
                Metered per run
              </span>
            </div>

            <div className="mt-3 overflow-hidden rounded-2xl border border-border bg-surface">
              {deskRuns.length ? (
                <ul className="divide-y divide-border/70">
                  {deskRuns.map((run) => (
                    <li key={run.id} className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <StatusChip status={run.status} />
                        <span className="text-[12px] font-medium text-foreground">
                          {run.trigger === "manual" ? "Manual run" : "Scheduled run"}
                        </span>
                        <span className="text-[11px] text-faint-foreground">{run.startedLabel}</span>
                        <span className="ml-auto inline-flex items-center gap-3 text-[10.5px] text-faint-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="size-3" />
                            {run.durationLabel}
                          </span>
                          <span>{run.costLabel}</span>
                        </span>
                      </div>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                        {run.skipReason ?? run.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-5 py-8 text-center">
                  <p className="text-[13px] font-medium text-foreground">No runs yet.</p>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    The first run is forced and usually takes 60–90 seconds.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Standards
            </p>
            <div className="mt-3 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {[
                { label: "Minimum sources", value: "3 independent", note: "Below this, skip the run" },
                { label: "Maximum items", value: "8 per brief", note: "Short enough to finish" },
                { label: "Dedupe window", value: "30 days", note: "No story twice" },
                { label: "Thin evidence", value: "Skip over pad", note: "A quiet run is a feature" },
              ].map((rule) => (
                <div key={rule.label} className="bg-surface px-4 py-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
                    {rule.label}
                  </p>
                  <p className="mt-1 text-[13px] font-semibold text-foreground">{rule.value}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{rule.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-faint-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              The writer model never has web access. A fresh-context audit cuts unsupported claims.
            </p>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              Schedule
            </p>
            <p className="mt-2 text-[14px] font-semibold text-foreground">{desk.cadenceLabel}</p>
            <p className="mt-1 text-[11.5px] text-muted-foreground">
              Next: {desk.status === "paused" ? "paused" : desk.nextRunLabel}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-border/70 pt-3 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <CalendarClock className="size-3.5 text-faint-foreground" />
                Africa/Lagos
              </span>
              <span className="text-faint-foreground">DST-safe</span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                Sources
              </p>
              <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[9.5px] font-medium text-muted-foreground">
                Auto
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {desk.sourceDomains.map((domain) => (
                <li key={domain} className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                  <Globe2 className="size-3.5 text-faint-foreground" />
                  <span className="truncate">{domain}</span>
                  <Check className="ml-auto size-3 text-success" />
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-border/70 pt-3 text-[10.5px] leading-relaxed text-faint-foreground">
              Auto mode searches the open web and a curated pack. Add domains to bias the scout.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              Voice & depth
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-border bg-background px-2.5 py-2">
                <p className="text-[9.5px] uppercase tracking-[0.12em] text-faint-foreground">Voice</p>
                <p className="mt-0.5 text-[11.5px] font-medium text-foreground">Analyst</p>
              </div>
              <div className="rounded-lg border border-border bg-background px-2.5 py-2">
                <p className="text-[9.5px] uppercase tracking-[0.12em] text-faint-foreground">Depth</p>
                <p className="mt-0.5 text-[11.5px] font-medium text-foreground">Standard</p>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[10.5px] text-faint-foreground">
              <SlidersHorizontal className="size-3" />
              5–8 items · English · plain prose
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              Delivery
            </p>
            <ul className="mt-3 space-y-2.5">
              {deliveryChannels.map((channel) => {
                const on = desk.channels.includes(channel.key);
                return (
                  <li key={channel.key} className="flex items-center gap-2 text-[11.5px]">
                    <channel.icon className="size-3.5 text-faint-foreground" />
                    <span className={on ? "text-foreground" : "text-faint-foreground"}>
                      {channel.label}
                    </span>
                    <span
                      className={
                        on
                          ? "ml-auto inline-flex items-center gap-1 text-[10px] font-medium text-success"
                          : "ml-auto inline-flex items-center gap-1 text-[10px] text-faint-foreground"
                      }
                    >
                      {on ? <Check className="size-3" /> : <X className="size-3" />}
                      {on ? "On" : "Off"}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 border-t border-border/70 pt-3 text-[10.5px] text-faint-foreground">
              One digest by default. Push is opt-in after the first brief.
            </p>
          </div>

          {desk.visibility === "public" ? (
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  Audience
                </p>
                <Users className="size-3.5 text-primary" />
              </div>
              <p className="mt-2 font-serif text-[26px] leading-none text-foreground">
                {desk.subscribers > 0 ? desk.subscribers.toLocaleString() : "—"}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {desk.subscribers > 0
                  ? "Subscribers · identities never shown"
                  : "No subscribers yet · share the public page"}
              </p>
              <div className="mt-3 space-y-1.5 border-t border-border/70 pt-3 text-[10.5px] text-muted-foreground">
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3 text-primary" />
                  Review required before publish
                </p>
                <p className="flex items-center gap-1.5">
                  <Mail className="size-3 text-faint-foreground" />
                  One-click unsubscribe in every email
                </p>
              </div>
              <Link
                href={`/d/${desk.slug}`}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-background px-3 py-2 text-[11.5px] font-semibold text-foreground transition-colors hover:bg-accent"
              >
                View public page
                <ArrowUpRight className="size-3" />
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  Privacy
                </p>
                <Lock className="size-3.5 text-faint-foreground" />
              </div>
              <p className="mt-2 text-[12.5px] font-medium text-foreground">Private to you</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                This desk and its briefs are invisible to other users, including by direct URL. You
                can publish it later without losing the archive.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
