import { db } from "../shared/firebase-admin";
import { sendEmail } from "../shared/email";
import { briefEmail, reviewEmail } from "../shared/email/templates";
import { nextRunAt } from "../shared/schedule";
import { col, fromDoc, list } from "../shared/store";
import { createUnsubscribeToken } from "../shared/tokens";
import type { Brief, Desk, OutboxEmail, Run, UserProfile } from "../shared/types";

const STALE_RUN_MS = 20 * 60_000;
const MAX_EMAIL_ATTEMPTS = 5;

/** Queues a run for every active desk whose slot has arrived, and advances its schedule. */
export async function scheduleDueDesks(): Promise<void> {
  const now = new Date();
  const due = await list<Desk>(
    col.desks().where("status", "==", "active").where("nextRunAt", "<=", now.toISOString()).limit(50),
  );

  for (const { id } of due) {
    await db().runTransaction(async (tx) => {
      const ref = col.desks().doc(id);
      const desk = fromDoc<Desk>(await tx.get(ref));
      if (!desk || desk.status !== "active" || !desk.nextRunAt || desk.nextRunAt > now.toISOString()) return;
      const runRef = col.runs().doc(`${desk.id}_${Date.parse(desk.nextRunAt)}`);
      const exists = (await tx.get(runRef)).exists;
      if (!exists) {
        const run: Omit<Run, "id"> = {
          deskId: desk.id,
          ownerId: desk.ownerId,
          trigger: "schedule",
          status: "queued",
          createdAt: now.toISOString(),
          startedAt: null,
          finishedAt: null,
          note: null,
          briefId: null,
          candidateCount: 0,
          sourceCount: 0,
          tokens: 0,
        };
        tx.set(runRef, run);
      }
      // Missed slots are not replayed: the next run is the next future slot.
      tx.update(ref, { nextRunAt: nextRunAt(desk, now) });
    });
  }
}

/** Claims up to `limit` queued runs, oldest first. Safe with several workers. */
export async function claimRuns(limit: number): Promise<Run[]> {
  if (limit <= 0) return [];
  const queued = await list<Run>(col.runs().where("status", "==", "queued").limit(100));
  const claimed: Run[] = [];

  for (const candidate of queued.sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    if (claimed.length >= limit) break;
    const run = await db().runTransaction(async (tx) => {
      const ref = col.runs().doc(candidate.id);
      const current = fromDoc<Run>(await tx.get(ref));
      if (current?.status !== "queued") return null;
      const startedAt = new Date().toISOString();
      tx.update(ref, { status: "running", startedAt });
      return { ...current, status: "running" as const, startedAt };
    });
    if (run) claimed.push(run);
  }
  return claimed;
}

/** Fails runs left "running" by a crashed or restarted worker. */
export async function recoverStaleRuns(): Promise<void> {
  const running = await list<Run>(col.runs().where("status", "==", "running"));
  const cutoff = new Date(Date.now() - STALE_RUN_MS).toISOString();
  for (const run of running) {
    if ((run.startedAt ?? run.createdAt) < cutoff) {
      await col.runs().doc(run.id).update({
        status: "failed",
        finishedAt: new Date().toISOString(),
        note: "The run was interrupted. You can run the desk again.",
      });
    }
  }
}

async function composeAndSend(job: OutboxEmail): Promise<"sent" | "cancelled"> {
  const [user, brief, desk] = await Promise.all([
    col.users().doc(job.userId).get().then((s) => fromDoc<UserProfile>(s)),
    col.briefs().doc(job.briefId).get().then((s) => fromDoc<Brief>(s)),
    col.desks().doc(job.deskId).get().then((s) => fromDoc<Desk>(s)),
  ]);
  // Preferences or visibility may have changed since the email was queued.
  if (!user || !brief || !desk || !user.emailEnabled) return "cancelled";

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

  if (job.kind === "review") {
    if (brief.status !== "in_review") return "cancelled";
    await sendEmail(reviewEmail({ to: user.email, brief, siteUrl }));
    return "sent";
  }

  const isOwner = desk.ownerId === user.id;
  if (brief.status !== "published" || (!isOwner && desk.visibility !== "public")) return "cancelled";

  const deskToken = createUnsubscribeToken(user.id, desk.id);
  await sendEmail(
    briefEmail({
      to: user.email,
      brief,
      siteUrl,
      unsubscribeDeskUrl: `${siteUrl}/unsubscribe?token=${deskToken}`,
      unsubscribeAllUrl: `${siteUrl}/unsubscribe?token=${createUnsubscribeToken(user.id, "all")}`,
      oneClickUrl: `${siteUrl}/api/unsubscribe?token=${deskToken}`,
    }),
  );
  return "sent";
}

/** Sends queued emails with exponential backoff. */
export async function sendQueuedEmails(): Promise<void> {
  const now = new Date().toISOString();
  const pending = await list<OutboxEmail>(col.outbox().where("status", "in", ["pending", "sending"]).limit(100));

  for (const candidate of pending) {
    if (candidate.nextAttemptAt > now) continue;
    const ref = col.outbox().doc(candidate.id);
    const job = await db().runTransaction(async (tx) => {
      const current = fromDoc<OutboxEmail>(await tx.get(ref));
      if (!current || current.nextAttemptAt > now || !["pending", "sending"].includes(current.status)) return null;
      // A lease: if this process dies mid-send, the job becomes eligible again.
      tx.update(ref, { status: "sending", nextAttemptAt: new Date(Date.now() + 5 * 60_000).toISOString() });
      return current;
    });
    if (!job) continue;

    try {
      const status = await composeAndSend(job);
      await ref.update({ status, sentAt: status === "sent" ? new Date().toISOString() : null, error: null });
    } catch (error) {
      const attempts = job.attempts + 1;
      const message = error instanceof Error ? error.message.slice(0, 500) : "unknown error";
      console.error(`email ${job.id} attempt ${attempts} failed:`, message);
      await ref.update({
        status: attempts >= MAX_EMAIL_ATTEMPTS ? "failed" : "pending",
        attempts,
        error: message,
        nextAttemptAt: new Date(Date.now() + 2 ** attempts * 60_000).toISOString(),
      });
    }
  }
}
