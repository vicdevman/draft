import Link from "next/link";
import type { Metadata } from "next";
import { EmptyState } from "@/components/app/empty-state";
import { PageHeader } from "@/components/app/page-header";
import { DiscoverBrowser } from "@/components/desk/discover-browser";
import { buttonClass } from "@/lib/button-class";
import { getPublicDesks } from "@/lib/server/data";

export const metadata: Metadata = { title: "Public desks" };
export const dynamic = "force-dynamic";

export default async function DiscoverPage() {
  const desks = await getPublicDesks();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-5 py-10 sm:px-8 sm:py-14">
      <PageHeader eyebrow="Directory" title="Public desks" description="Standing questions other people are keeping an eye on." />
      {desks.length ? (
        <DiscoverBrowser desks={desks} />
      ) : (
        <EmptyState title="No public desks yet.">
          <p>Be the first to publish one.</p>
          <Link href="/desks/new" className={buttonClass()}>Build a desk</Link>
        </EmptyState>
      )}
    </div>
  );
}
