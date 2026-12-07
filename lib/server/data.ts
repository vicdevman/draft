import "server-only";
import { db } from "@/shared/firebase-admin";
import { col, fromDoc, list, subscriptionId } from "@/shared/store";
import type { Brief, Desk, InboxEntry, Run, Subscription, UserProfile } from "@/shared/types";

const newestFirst = <T extends { createdAt: string }>(items: T[]) =>
  items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export const getDesk = async (id: string) => fromDoc<Desk>(await col.desks().doc(id).get());

export async function getDeskBySlug(slug: string) {
  return (await list<Desk>(col.desks().where("slug", "==", slug).limit(1)))[0] ?? null;
}

export async function getOwnDesks(userId: string) {
  return newestFirst(await list<Desk>(col.desks().where("ownerId", "==", userId)));
}

export async function getPublicDesks() {
  const desks = await list<Desk>(col.desks().where("visibility", "==", "public").limit(200));
  return desks.filter((desk) => desk.status !== "archived").sort((a, b) => b.subscriberCount - a.subscriberCount);
}

export const getRuns = (deskId: string, count = 15) =>
  list<Run>(col.runs().where("deskId", "==", deskId).orderBy("createdAt", "desc").limit(count));

export const getDeskBriefs = (deskId: string, count = 50) =>
  list<Brief>(col.briefs().where("deskId", "==", deskId).orderBy("createdAt", "desc").limit(count));

export const canReadDeskPublicly = (desk: Desk) => desk.visibility === "public" && desk.status !== "archived";

/** The single access rule for briefs: owners see their own; everyone else only published public ones. */
export async function getBriefFor(id: string, userId: string | null) {
  const brief = fromDoc<Brief>(await col.briefs().doc(id).get());
  if (!brief) return null;
  const desk = await getDesk(brief.deskId);
  if (!desk) return null;
  const isOwner = desk.ownerId === userId;
  if (!isOwner && !(brief.status === "published" && canReadDeskPublicly(desk))) return null;
  return { brief, desk, isOwner };
}

export interface InboxRow {
  entry: InboxEntry;
  brief: Brief;
  isPrivate: boolean;
}

export async function getInbox(userId: string, count = 60): Promise<InboxRow[]> {
  const entries = await list<InboxEntry>(col.inbox(userId).orderBy("publishedAt", "desc").limit(count));
  return hydrate(userId, entries);
}

export async function getSaved(userId: string): Promise<InboxRow[]> {
  const entries = await list<InboxEntry>(col.inbox(userId).where("savedAt", "!=", null));
  entries.sort((a, b) => (b.savedAt ?? "").localeCompare(a.savedAt ?? ""));
  return hydrate(userId, entries);
}

async function hydrate(userId: string, entries: InboxEntry[]): Promise<InboxRow[]> {
  if (!entries.length) return [];
  const briefs = (await db().getAll(...entries.map((e) => col.briefs().doc(e.briefId))))
    .map((snapshot) => fromDoc<Brief>(snapshot));
  const deskIds = [...new Set(briefs.flatMap((brief) => (brief ? [brief.deskId] : [])))];
  const desks = new Map(
    deskIds.length
      ? (await db().getAll(...deskIds.map((id) => col.desks().doc(id)))).map((s) => [s.id, fromDoc<Desk>(s)])
      : [],
  );

  return entries.flatMap((entry, index) => {
    const brief = briefs[index];
    const desk = brief ? desks.get(brief.deskId) : null;
    if (!brief || !desk) return [];
    const isOwner = desk.ownerId === userId;
    if (!isOwner && !(brief.status === "published" && canReadDeskPublicly(desk))) return [];
    return [{ entry, brief, isPrivate: desk.visibility === "private" }];
  });
}

export async function getInboxEntry(userId: string, briefId: string) {
  const snapshot = await col.inbox(userId).doc(briefId).get();
  return snapshot.exists ? (snapshot.data() as InboxEntry) : null;
}

export const getSubscription = async (userId: string, deskId: string) =>
  fromDoc<Subscription>(await col.subscriptions().doc(subscriptionId(userId, deskId)).get());

export async function getSubscriptions(userId: string) {
  const subs = await list<Subscription>(col.subscriptions().where("userId", "==", userId));
  const rows = await Promise.all(subs.map(async (sub) => ({ sub, desk: await getDesk(sub.deskId) })));
  return rows.flatMap((row) => (row.desk ? [{ sub: row.sub, desk: row.desk }] : []));
}

export async function getAdminOverview() {
  const [users, desks, briefs, feedback, runs, emails, worker] = await Promise.all([
    col.users().count().get(),
    list<Desk>(col.desks().limit(500)),
    col.briefs().count().get(),
    list<import("@/shared/types").FeedbackEntry>(col.feedback().orderBy("createdAt", "desc").limit(100)),
    list<Run>(col.runs().orderBy("createdAt", "desc").limit(30)),
    col.outbox().where("status", "==", "failed").count().get(),
    col.system().doc("worker").get(),
  ]);
  return {
    userCount: users.data().count,
    desks: newestFirst(desks),
    briefCount: briefs.data().count,
    feedback,
    runs,
    failedEmails: emails.data().count,
    workerSeenAt: (worker.data()?.lastSeenAt as string | undefined) ?? null,
    workerOnline: Date.now() - Date.parse((worker.data()?.lastSeenAt as string | undefined) ?? "1970-01-01") < 3 * 60_000,
  };
}

export const getProfile = async (id: string) => fromDoc<UserProfile>(await col.users().doc(id).get());
