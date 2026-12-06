import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, CircleSlash, Plus } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { StatusChip } from "@/components/app/status-chip";
import { BriefCard } from "@/components/brief/brief-card";
import { desks, getDeskById, getLatestBriefs, runs } from "@/lib/demo-data";

export default function InboxPage() {
  const latestBriefs = getLatestBriefs();
  const quietRuns = runs.filter((run) => run.status === "skipped");
  const activeDesks = desks.filter((desk) => desk.status === "active");
  const dueToday = activeDesks.length;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Tuesday, 17 November"
        title="Inbox"
        description="Two briefs waiting. Two desks were quiet. One schedule is paused."
        actions={
          <>
            <Link
              href="/desks/new"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
            >
              <Plus className="size-3.5 text-primary" />
              New desk
            </Link>
            <Link
              href="/settings"
              className="hidden rounded-lg bg-foreground px-3.5 py-2 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Delivery settings
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Briefs waiting", value: "2", note: "Across 2 desks", icon: CheckCircle2 },
          { label: "Desks active", value: String(activeDesks.length), note: "1 paused", icon: CalendarClock },
          { label: "Quiet runs", value: String(quietRuns.length), note: "Skipped with a reason", icon: CircleSlash },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-surface p-4">
            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
                {stat.label}
              </p>
              <stat.icon className="size-3.5 text-primary" />
            </div>
            <p className="mt-2 font-serif text-[30px] leading-none text-foreground">{stat.value}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{stat.note}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              Today
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              2 new briefs · {dueToday} desks ran
            </p>
          </div>
          <Link
            href="/desks"
            className="inline-flex items-center gap-1 text-[11.5px] font-medium text-muted-foreground hover:text-foreground"
          >
            Manage desks
            <ArrowRight className="size-3" />
          </Link>
        </div>

        {latestBriefs.map((brief, index) => {
          const desk = getDeskById(brief.deskId);
          if (!desk) return null;
          return (
            <BriefCard key={brief.id} brief={brief} desk={desk} unread={index === 0} />
          );
        })}
      </section>

      {quietRuns.length ? (
        <section className="rounded-2xl border border-border bg-surface/60">
          <div className="border-b border-border/70 px-5 py-3.5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              Quiet runs
            </p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              A skipped run is a working system, not a broken one.
            </p>
          </div>
          <ul className="divide-y divide-border/70">
            {quietRuns.map((run) => {
              const desk = getDeskById(run.deskId);
              if (!desk) return null;
              return (
                <li key={run.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusChip status="skipped" label="Quiet" />
                    <Link
                      href={`/desks/${desk.id}`}
                      className="text-[12.5px] font-semibold text-foreground hover:text-primary"
                    >
                      {desk.title}
                    </Link>
                    <span className="text-[11px] text-faint-foreground">{run.startedLabel}</span>
                  </div>
                  <p className="mt-2 max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground">
                    {run.skipReason}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="flex flex-col gap-4 rounded-2xl border border-dashed border-border-strong bg-surface/40 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold text-foreground">What should your desk watch?</p>
          <p className="mt-1 text-[12px] text-muted-foreground">
            Build one in under two minutes. Private by default.
          </p>
        </div>
        <Link
          href="/desks/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
        >
          Create a desk
          <ArrowRight className="size-3.5" />
        </Link>
      </section>
    </div>
  );
}
