import type { Metadata } from "next";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { BriefCard } from "@/components/brief/brief-card";
import { requireUser } from "@/lib/server/auth";
import { getSaved } from "@/lib/server/data";

export const metadata: Metadata = { title: "Saved" };

export default async function SavedPage() {
  const user = await requireUser("/saved");
  const rows = await getSaved(user.id);
  return (
    <div className="space-y-6">
      <PageHeader title="Saved" description="Briefs you want to come back to." />
      {rows.length ? (
        rows.map(({ brief, isPrivate }) => <BriefCard key={brief.id} brief={brief} timezone={user.timezone} isPrivate={isPrivate} />)
      ) : (
        <EmptyState title="Nothing saved.">Use Save on any brief.</EmptyState>
      )}
    </div>
  );
}
