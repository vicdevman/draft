import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { unpublishDesk } from "@/app/actions/admin";
import { PageHeader } from "@/components/app/page-header";
import { StatusChip } from "@/components/app/status-chip";
import { ActionButton } from "@/components/ui/action-button";
import { formatDateTime } from "@/lib/format";
import { requireUser } from "@/lib/server/auth";
import { getAdminOverview } from "@/lib/server/data";

export const metadata: Metadata = { title: "Admin" };

const section = "text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground";
const panel = "mt-2 divide-y divide-border/70 rounded-2xl border border-border bg-surface text-[12.5px]";

export default async function AdminPage() {
  const user = await requireUser("/admin");
  if (!user.isAdmin) notFound();
  const data = await getAdminOverview();
  const brief = data.feedback.filter((f) => f.rating);
  const useful = brief.filter((f) => f.rating === "useful").length;

  const stats = [
    ["Users", data.userCount],
    ["Desks", data.desks.length],
    ["Briefs", data.briefCount],
    ["Rated useful", brief.length ? `${Math.round((useful / brief.length) * 100)}%` : "—"],
    ["Failed emails", data.failedEmails],
    ["Worker", data.workerOnline ? "Online" : "Offline"],
  ] as const;

  return (
    <div className="space-y-8">
      <PageHeader title="Admin" description={`Worker last seen: ${formatDateTime(data.workerSeenAt, user.timezone)}`} />
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-surface p-4">
            <dt className={section}>{label}</dt>
            <dd className="mt-1 font-serif text-[28px]">{value}</dd>
          </div>
        ))}
      </dl>

      <section>
        <p className={section}>Feedback</p>
        <ul className={panel}>
          {data.feedback.map((item) => (
            <li key={item.id} className="p-4">
              <p>{item.comment || <span className="text-muted-foreground">No comment</span>}</p>
              <p className="mt-1 text-[11px] text-faint-foreground">
                {item.userEmail} · {formatDateTime(item.createdAt, user.timezone)}
                {item.rating ? ` · ${item.rating.replace("_", " ")}` : ""}
                {item.page ? ` · ${item.page}` : ""}
              </p>
            </li>
          ))}
          {!data.feedback.length ? <li className="p-4 text-muted-foreground">Nothing yet.</li> : null}
        </ul>
      </section>

      <section>
        <p className={section}>Recent runs</p>
        <ul className={panel}>
          {data.runs.map((run) => (
            <li key={run.id} className="flex flex-wrap items-center gap-3 p-4">
              <StatusChip status={run.status} />
              <span className="min-w-0 flex-1">{run.note ?? "In progress"}</span>
              <span className="text-[11px] text-faint-foreground">
                {formatDateTime(run.createdAt, user.timezone)} · {run.tokens.toLocaleString()} tokens
              </span>
            </li>
          ))}
          {!data.runs.length ? <li className="p-4 text-muted-foreground">No runs yet.</li> : null}
        </ul>
      </section>

      <section>
        <p className={section}>Public desks</p>
        <ul className={panel}>
          {data.desks.filter((d) => d.visibility === "public").map((desk) => (
            <li key={desk.id} className="flex flex-wrap items-center gap-3 p-4">
              <Link href={`/d/${desk.slug}`} className="min-w-0 flex-1 font-medium">{desk.title} · {desk.ownerName}</Link>
              <ActionButton action={unpublishDesk.bind(null, desk.id)} variant="danger" confirm="Unpublish and pause this desk?">
                Unpublish
              </ActionButton>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
