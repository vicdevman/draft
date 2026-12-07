import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { reviewBrief } from "@/app/actions/desks";
import { BriefActions, BriefFeedback, MarkRead } from "@/components/brief/brief-actions";
import { BriefReader } from "@/components/brief/brief-reader";
import { SubscribeButton } from "@/components/desk/subscribe-button";
import { ActionButton } from "@/components/ui/action-button";
import { col } from "@/shared/store";
import type { FeedbackEntry } from "@/shared/types";
import { getUser } from "@/lib/server/auth";
import { getBriefFor, getInboxEntry, getSubscription } from "@/lib/server/data";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  // Metadata only ever describes what an anonymous visitor may see.
  const found = await getBriefFor(id, null);
  if (!found) return { title: "Brief", robots: { index: false } };
  const { title, dek } = found.brief;
  return { title, description: dek, openGraph: { title, description: dek, type: "article" } };
}

export default async function BriefPage({ params }: PageProps) {
  const { id } = await params;
  const user = await getUser();
  const found = await getBriefFor(id, user?.id ?? null);
  if (!found) notFound();
  const { brief, desk, isOwner } = found;

  const [entry, feedback, subscription] = user
    ? await Promise.all([
        getInboxEntry(user.id, brief.id),
        col.feedback().doc(`${user.id}_${brief.id}`).get().then((s) => s.data() as FeedbackEntry | undefined),
        getSubscription(user.id, desk.id),
      ])
    : [null, undefined, null];

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      {entry && !entry.readAt ? <MarkRead briefId={brief.id} /> : null}
      <BriefReader
        brief={brief}
        desk={desk}
        timezone={user?.timezone}
        back={user ? { href: "/inbox", label: "Inbox" } : { href: `/d/${desk.slug}`, label: desk.title }}
        actions={
          <BriefActions
            briefId={brief.id}
            title={brief.title}
            signedIn={Boolean(user)}
            initialSaved={Boolean(entry?.savedAt)}
            shareable={desk.visibility === "public" && brief.status === "published"}
          />
        }
        footer={
          <div className="mt-10 space-y-8 border-t border-border/70 pt-6">
            {isOwner && brief.status === "in_review" ? (
              <div className="rounded-2xl border border-primary/40 bg-surface p-5">
                <p className="text-[13px] font-semibold">Waiting for your review</p>
                <p className="mt-1 text-[12px] text-muted-foreground">Check the claims against the sources, then publish or reject.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <ActionButton action={reviewBrief.bind(null, brief.id, "approve")}>
                    <Check className="size-3.5" />
                    Approve and publish
                  </ActionButton>
                  <ActionButton action={reviewBrief.bind(null, brief.id, "reject")} variant="secondary">
                    <X className="size-3.5" />
                    Reject
                  </ActionButton>
                </div>
              </div>
            ) : null}
            {user ? (
              <BriefFeedback briefId={brief.id} initialRating={feedback?.rating ?? null} initialComment={feedback?.comment ?? ""} />
            ) : null}
            {!isOwner && desk.visibility === "public" ? (
              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-serif text-[20px]">Get {desk.title} in your inbox.</p>
                <div className="mt-3">
                  <SubscribeButton deskId={desk.id} signedIn={Boolean(user)} subscribed={Boolean(subscription)} returnTo={`/b/${brief.id}`} />
                </div>
              </div>
            ) : null}
          </div>
        }
      />
    </div>
  );
}
