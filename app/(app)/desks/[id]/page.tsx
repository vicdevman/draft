import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { StatusChip } from "@/components/app/status-chip";
import { BriefCard } from "@/components/brief/brief-card";
import { DeskControls } from "@/components/desk/desk-controls";
import { DeskForm } from "@/components/desk/desk-form";
import { RunWatcher } from "@/components/desk/run-watcher";
import { timezoneList } from "@/lib/desk-defaults";
import { cadenceLabel, formatDateTime, plural } from "@/lib/format";
import { requireUser } from "@/lib/server/auth";
import { getDesk, getDeskBriefs, getRuns } from "@/lib/server/data";
import { deskInputSchema } from "@/shared/schemas";

export const metadata: Metadata = { title: "Desk studio" };

const section = "text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground";

export default async function DeskStudioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/desks/${id}`);
  const desk = await getDesk(id);
  if (!desk || desk.ownerId !== user.id) notFound();

  const [runs, briefs] = await Promise.all([getRuns(id), getDeskBriefs(id, 20)]);
  const busy = runs.some((run) => run.status === "queued" || run.status === "running");
  // Strip server-managed fields before handing the desk to the editor.
  const editable = deskInputSchema.parse(desk);

  return (
    <div className="space-y-10">
      <RunWatcher active={busy} />
      <div className="space-y-5">
        <PageHeader
          eyebrow={`${desk.visibility === "public" ? "Public" : "Private"} desk · ${cadenceLabel(desk)}`}
          title={desk.title}
          description={desk.intent}
          actions={<StatusChip status={desk.status} />}
        />
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-muted-foreground">
          <span>Next run: {desk.nextRunAt ? formatDateTime(desk.nextRunAt, desk.timezone) : "not scheduled"}</span>
          <span>{plural(desk.issueCount, "brief")} filed</span>
          {desk.visibility === "public" ? (
            <>
              <span>{plural(desk.subscriberCount, "subscriber")}</span>
              <Link href={`/d/${desk.slug}`} className="inline-flex items-center gap-1 font-semibold text-primary">
                Public page <ExternalLink className="size-3" />
              </Link>
            </>
          ) : null}
        </div>
        <DeskControls desk={desk} busy={busy} />
      </div>

      <section>
        <p className={section}>Runs</p>
        {runs.length ? (
          <ul className="mt-2 divide-y divide-border/70 rounded-2xl border border-border bg-surface">
            {runs.map((run) => (
              <li key={run.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:gap-4">
                <StatusChip status={run.status} />
                <div className="min-w-0 flex-1 text-[12.5px]">
                  <p>{run.note ?? (run.status === "queued" ? "Waiting for the research worker." : "Searching, reading and checking sources.")}</p>
                  <p className="text-[11px] text-faint-foreground">
                    {formatDateTime(run.createdAt, user.timezone)} · {run.trigger}
                    {run.candidateCount ? ` · ${run.candidateCount} results, ${run.sourceCount} sources` : ""}
                  </p>
                </div>
                {run.briefId ? <Link href={`/b/${run.briefId}`} className="text-[12px] font-semibold text-primary">Open brief</Link> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[12.5px] text-muted-foreground">No runs yet.</p>
        )}
      </section>

      <section className="space-y-4">
        <p className={section}>Briefs</p>
        {briefs.length ? (
          briefs.map((brief) => <BriefCard key={brief.id} brief={brief} timezone={user.timezone} />)
        ) : (
          <EmptyState title="Nothing filed yet.">A brief appears here when a run finds enough to report.</EmptyState>
        )}
      </section>

      <section>
        <p className={`${section} mb-4`}>Settings</p>
        <DeskForm key={desk.updatedAt} deskId={desk.id} initial={editable} timezones={timezoneList()} />
      </section>
    </div>
  );
}
