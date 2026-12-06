import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarClock, FileText, Plus, Users } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { DeskCard } from "@/components/desk/desk-card";
import { desks } from "@/lib/demo-data";

export const metadata: Metadata = { title: "My desks" };

export default function DesksPage() {
  const running = desks.filter((desk) => desk.status === "active");
  const paused = desks.filter((desk) => desk.status === "paused");
  const drafts = desks.filter((desk) => desk.status === "draft");
  const publicDesks = desks.filter((desk) => desk.visibility === "public");
  const subscribers = publicDesks.reduce((total, desk) => total + desk.subscribers, 0);
  const briefsFiled = desks.reduce((total, desk) => total + desk.briefCount, 0);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="The studio"
        title="My desks"
        description="A desk is a standing question that keeps reading. One habit: read the brief, not the feed."
        actions={
          <>
            <Link
              href="/discover"
              className="hidden rounded-lg border border-border bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent sm:inline-flex"
            >
              Browse public desks
            </Link>
            <Link
              href="/desks/new"
              className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
            >
              <Plus className="size-3.5" />
              New desk
            </Link>
          </>
        }
      />

      <section className="grid overflow-hidden rounded-2xl border border-border bg-surface sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Running",
            value: String(running.length),
            note: "Desks on a schedule",
            icon: CalendarClock,
          },
          {
            label: "Briefs filed",
            value: String(briefsFiled),
            note: "All time, all desks",
            icon: FileText,
          },
          {
            label: "Subscribers",
            value: subscribers.toLocaleString(),
            note: `Across ${publicDesks.length} public desks`,
            icon: Users,
          },
          {
            label: "Paused or draft",
            value: String(paused.length + drafts.length),
            note: "Not currently running",
            icon: ArrowUpRight,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border-b border-border/70 p-5 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                {stat.label}
              </p>
              <stat.icon className="size-3.5 text-primary" />
            </div>
            <p className="mt-2 font-serif text-[32px] leading-none text-foreground">{stat.value}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{stat.note}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Running
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              {running.length === 1 ? "One desk is active." : `${running.length} desks are active.`}
            </p>
          </div>
          <span className="hidden text-[11px] text-faint-foreground sm:block">
            Sorted by next run
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {running.map((desk) => (
            <DeskCard key={desk.id} desk={desk} />
          ))}

          <Link
            href="/desks/new"
            className="group flex min-h-[220px] flex-col items-start justify-between rounded-2xl border border-dashed border-border-strong bg-surface/40 p-5 transition-colors hover:border-primary/50 hover:bg-surface"
          >
            <span className="flex size-8 items-center justify-center rounded-full border border-border bg-surface text-primary">
              <Plus className="size-4" />
            </span>
            <span className="mt-6">
              <span className="block text-[15px] font-semibold text-foreground">
                Start another desk
              </span>
              <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">
                One question per desk. Daily, weekly, or weekdays. Private by default.
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-medium text-primary">
                Build a desk
                <ArrowRight className="size-3" />
              </span>
            </span>
          </Link>
        </div>
      </section>

      {paused.length + drafts.length > 0 ? (
        <section>
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Not running
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              Paused desks keep their archive. Drafts have not run yet.
            </p>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[...paused, ...drafts].map((desk) => (
              <DeskCard key={desk.id} desk={desk} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="flex flex-col gap-4 rounded-2xl border border-border bg-surface-sunken/50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="text-[13.5px] font-semibold text-foreground">
            A desk can be a publication.
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
            Make any desk public and subscribers get the same brief, on the same schedule, with your
            name on it. Public desks are reviewed before the first issue.
          </p>
        </div>
        <Link
          href="/discover"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
        >
          See what public looks like
          <ArrowUpRight className="size-3.5" />
        </Link>
      </section>
    </div>
  );
}
