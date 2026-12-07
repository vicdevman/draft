import Link from "next/link";
import type { Metadata } from "next";
import { CircleSlash, Plus } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { BriefCard } from "@/components/brief/brief-card";
import { RunWatcher } from "@/components/desk/run-watcher";
import { buttonClass } from "@/lib/button-class";
import { formatDateTime } from "@/lib/format";
import { requireUser } from "@/lib/server/auth";
import { getInbox, getOwnDesks, getRuns } from "@/lib/server/data";

export const metadata: Metadata = { title: "Inbox" };

export default async function InboxPage() {
  const user = await requireUser("/inbox");
  const [rows, desks] = await Promise.all([getInbox(user.id), getOwnDesks(user.id)]);
  const latestRuns = await Promise.all(
    desks.filter((d) => d.status !== "archived").map(async (desk) => ({ desk, run: (await getRuns(desk.id, 1))[0] })),
  );
  const working = latestRuns.filter(({ run }) => run?.status === "queued" || run?.status === "running");
  const quiet = latestRuns.filter(({ run }) => run?.status === "skipped" || run?.status === "failed");

  return (
    <div className="space-y-8">
      <RunWatcher active={working.length > 0} />
      <PageHeader
        eyebrow={formatDateTime(new Date().toISOString(), user.timezone)}
        title="Inbox"
        actions={
          <Link href="/desks/new" className={buttonClass("secondary")}>
            <Plus className="size-3.5 text-primary" />
            New desk
          </Link>
        }
      />

      {working.map(({ desk }) => (
        <p key={desk.id} className="rounded-xl border border-primary/30 bg-surface px-4 py-3 text-[12.5px]">
          <span className="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-primary" />
          Researching <Link href={`/desks/${desk.id}`} className="font-semibold">{desk.title}</Link>. This usually takes a few minutes.
        </p>
      ))}

      <section className="space-y-4">
        {rows.length ? (
          rows.map(({ entry, brief, isPrivate }) => (
            <BriefCard key={brief.id} brief={brief} timezone={user.timezone} isPrivate={isPrivate} unread={!entry.readAt} />
          ))
        ) : (
          <EmptyState title="No briefs yet.">
            {desks.length ? (
              <p>Your desks will file here. You can also run one now from its studio.</p>
            ) : (
              <>
                <p>Create a desk and its first research run starts straight away.</p>
                <div className="flex gap-2">
                  <Link href="/desks/new" className={buttonClass()}>Build a desk</Link>
                  <Link href="/discover" className={buttonClass("secondary")}>Browse public desks</Link>
                </div>
              </>
            )}
          </EmptyState>
        )}
      </section>

      {quiet.length ? (
        <section>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">Quiet desks</p>
          <ul className="mt-2 divide-y divide-border/70 rounded-2xl border border-border bg-surface">
            {quiet.map(({ desk, run }) => (
              <li key={desk.id}>
                <Link href={`/desks/${desk.id}`} className="flex items-start gap-3 p-4">
                  <CircleSlash className="mt-0.5 size-4 shrink-0 text-faint-foreground" />
                  <span className="text-[12.5px]">
                    <span className="font-semibold">{desk.title}</span>
                    <span className="block text-muted-foreground">{run.note}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
