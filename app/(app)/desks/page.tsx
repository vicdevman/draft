import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { DeskCard } from "@/components/desk/desk-card";
import { buttonClass } from "@/lib/button-class";
import { limits } from "@/lib/limits";
import { requireUser } from "@/lib/server/auth";
import { getOwnDesks } from "@/lib/server/data";

export const metadata: Metadata = { title: "My desks" };

export default async function DesksPage() {
  const user = await requireUser("/desks");
  const desks = await getOwnDesks(user.id);
  const groups = (["active", "paused", "archived"] as const).map((status) => ({
    status,
    desks: desks.filter((desk) => desk.status === status),
  }));

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`${desks.length} of ${limits.desksPerUser} beta desks`}
        title="My desks"
        actions={
          <Link href="/desks/new" className={buttonClass()}>
            <Plus className="size-3.5" />
            New desk
          </Link>
        }
      />
      {!desks.length ? (
        <EmptyState title="No desks yet.">A desk holds one standing question and researches it on schedule.</EmptyState>
      ) : null}
      {groups.map((group) =>
        group.desks.length ? (
          <section key={group.status}>
            <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">{group.status}</p>
            <div className="grid gap-4 md:grid-cols-2">
              {group.desks.map((desk) => (
                <DeskCard key={desk.id} desk={desk} href={`/desks/${desk.id}`} />
              ))}
            </div>
          </section>
        ) : null,
      )}
    </div>
  );
}
