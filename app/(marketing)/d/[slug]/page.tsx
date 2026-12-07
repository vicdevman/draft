import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, CalendarClock, FileText, Mail, Users } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";
import { InitialsAvatar } from "@/components/app/initials-avatar";
import { BriefCard } from "@/components/brief/brief-card";
import { SubscribeButton } from "@/components/desk/subscribe-button";
import { cadenceLabel, initials, plural } from "@/lib/format";
import { getUser } from "@/lib/server/auth";
import { canReadDeskPublicly, getDeskBriefs, getDeskBySlug, getSubscription } from "@/lib/server/data";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const desk = await getDeskBySlug((await params).slug);
  if (!desk || !canReadDeskPublicly(desk)) return { title: "Desk not found" };
  return { title: `${desk.title} — a public desk`, description: desk.intent };
}

export default async function PublicDeskPage({ params }: PageProps) {
  const desk = await getDeskBySlug((await params).slug);
  if (!desk || !canReadDeskPublicly(desk)) notFound();

  const user = await getUser();
  const isOwner = user?.id === desk.ownerId;
  const briefs = (await getDeskBriefs(desk.id)).filter((brief) => brief.status === "published");
  const subscribed = user && !isOwner ? Boolean(await getSubscription(user.id, desk.id)) : false;

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/discover" className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" />
        All public desks
      </Link>

      <header className="mt-8 border-b border-border/70 pb-10">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">Public desk</p>
        <h1 className="mt-4 text-balance font-serif text-[48px] leading-[0.98] tracking-[-0.03em] sm:text-[64px]">{desk.title}</h1>
        <p className="mt-4 max-w-[60ch] text-[16px] italic leading-relaxed text-muted-foreground">&ldquo;{desk.intent}&rdquo;</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <InitialsAvatar initials={initials(desk.ownerName)} name={desk.ownerName} size="sm" />
            Curated by {desk.ownerName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="size-3.5" />
            {cadenceLabel(desk)} ({desk.timezone})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5" />
            {plural(desk.subscriberCount, "subscriber")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FileText className="size-3.5" />
            {plural(briefs.length, "brief")}
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {isOwner ? (
            <Link href={`/desks/${desk.id}`} className="text-[13px] font-semibold text-primary hover:underline">
              This is your desk. Open the studio.
            </Link>
          ) : (
            <>
              <SubscribeButton deskId={desk.id} signedIn={Boolean(user)} subscribed={subscribed} returnTo={`/d/${desk.slug}`} />
              <span className="inline-flex items-center gap-1.5 text-[11.5px] text-faint-foreground">
                <Mail className="size-3.5" />
                One email per issue. Unsubscribe anytime.
              </span>
            </>
          )}
        </div>
      </header>

      <section className="mt-10 space-y-4">
        {briefs.length ? (
          briefs.map((brief) => <BriefCard key={brief.id} brief={brief} timezone={user?.timezone} />)
        ) : (
          <EmptyState title="No briefs yet.">The first issue arrives after the next successful run.</EmptyState>
        )}
      </section>
    </div>
  );
}
