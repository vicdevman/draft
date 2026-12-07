import { db } from "./firebase-admin";
import { col, fromDoc, list } from "./store";
import type { Brief, Desk, OutboxEmail, Subscription, UserProfile } from "./types";

function outboxDoc(
  brief: Brief,
  userId: string,
  kind: OutboxEmail["kind"],
): [string, Omit<OutboxEmail, "id">] {
  const now = new Date().toISOString();
  return [
    `${kind}_${brief.id}_${userId}`,
    {
      userId,
      briefId: brief.id,
      deskId: brief.deskId,
      kind,
      status: "pending",
      attempts: 0,
      nextAttemptAt: now,
      createdAt: now,
      sentAt: null,
      error: null,
    },
  ];
}

/** Tells a curator that a public brief is waiting for approval. */
export async function requestReview(desk: Desk, brief: Brief): Promise<void> {
  await col.inbox(desk.ownerId).doc(brief.id).set({
    briefId: brief.id,
    deskId: desk.id,
    publishedAt: brief.createdAt,
    readAt: null,
    savedAt: null,
  });
  if (desk.emailOwner) {
    const [id, data] = outboxDoc(brief, desk.ownerId, "review");
    await col.outbox().doc(id).set(data);
  }
}

/**
 * Fans a published brief out to the owner and subscribers: one inbox entry each,
 * plus a queued email for those who want it. Safe to call twice.
 */
export async function deliverBrief(desk: Desk, brief: Brief): Promise<number> {
  const recipients = new Map<string, boolean>([[desk.ownerId, desk.emailOwner]]);

  if (desk.visibility === "public") {
    const subs = await list<Subscription>(col.subscriptions().where("deskId", "==", desk.id));
    for (const sub of subs) {
      if (sub.userId !== desk.ownerId) recipients.set(sub.userId, sub.email);
    }
  }

  for (const [userId, wantsEmail] of recipients) {
    const user = fromDoc<UserProfile>(await col.users().doc(userId).get());
    if (!user) continue;

    const batch = db().batch();
    const inboxRef = col.inbox(userId).doc(brief.id);
    const existing = await inboxRef.get();
    batch.set(
      inboxRef,
      {
        briefId: brief.id,
        deskId: desk.id,
        publishedAt: brief.publishedAt ?? brief.createdAt,
        ...(existing.exists ? {} : { readAt: null, savedAt: null }),
      },
      { merge: true },
    );

    if (wantsEmail && user.emailEnabled) {
      const [id, data] = outboxDoc(brief, userId, "brief");
      const ref = col.outbox().doc(id);
      if (!(await ref.get()).exists) batch.set(ref, data);
    }
    await batch.commit();
  }

  return recipients.size;
}
