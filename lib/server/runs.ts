import "server-only";
import { db } from "@/shared/firebase-admin";
import { col } from "@/shared/store";
import type { Run, RunTrigger } from "@/shared/types";
import { limits } from "@/lib/limits";

/** Queues a run for the worker, enforcing one active run per desk and a daily per-user budget. */
export async function queueRun(userId: string, deskId: string, trigger: RunTrigger): Promise<string | null> {
  const now = new Date().toISOString();
  const usageRef = col.users().doc(userId).collection("usage").doc(now.slice(0, 10));

  return db().runTransaction(async (tx) => {
    const active = await tx.get(col.runs().where("deskId", "==", deskId).orderBy("createdAt", "desc").limit(5));
    if (active.docs.some((doc) => ["queued", "running"].includes(doc.get("status")))) {
      return "A run is already in progress for this desk.";
    }
    const used = ((await tx.get(usageRef)).get("runs") as number | undefined) ?? 0;
    if (used >= limits.manualRunsPerDay) {
      return `You have used all ${limits.manualRunsPerDay} manual runs for today. Scheduled runs continue.`;
    }
    const run: Omit<Run, "id"> = {
      deskId,
      ownerId: userId,
      trigger,
      status: "queued",
      createdAt: now,
      startedAt: null,
      finishedAt: null,
      note: null,
      briefId: null,
      candidateCount: 0,
      sourceCount: 0,
      tokens: 0,
    };
    tx.set(col.runs().doc(), run);
    tx.set(usageRef, { runs: used + 1 }, { merge: true });
    return null;
  });
}
