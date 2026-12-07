"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/shared/firebase-admin";
import { deliverBrief } from "@/shared/publish";
import { nextRunAt } from "@/shared/schedule";
import { deskInputSchema } from "@/shared/schemas";
import { col, deleteAll, fromDoc, subscriptionId } from "@/shared/store";
import type { Brief, Desk, DeskStatus } from "@/shared/types";
import { limits } from "@/lib/limits";
import { requireUser } from "@/lib/server/auth";
import { getDesk, getOwnDesks } from "@/lib/server/data";
import { queueRun } from "@/lib/server/runs";

export type ActionResult = { error?: string; notice?: string };

async function ownedDesk(deskId: string) {
  const user = await requireUser();
  const desk = await getDesk(deskId);
  if (!desk || desk.ownerId !== user.id) throw new Error("Desk not found");
  return { user, desk };
}

const refreshAll = () => revalidatePath("/", "layout");

export async function createDesk(input: unknown): Promise<ActionResult> {
  const user = await requireUser("/desks/new");
  const parsed = deskInputSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if ((await getOwnDesks(user.id)).length >= limits.desksPerUser) {
    return { error: `The beta allows ${limits.desksPerUser} desks per person. Delete one to make room.` };
  }

  const ref = col.desks().doc();
  const slugBase = parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
  const now = new Date().toISOString();
  const desk: Omit<Desk, "id"> = {
    ...parsed.data,
    slug: `${slugBase || "desk"}-${randomBytes(3).toString("hex")}`,
    ownerId: user.id,
    ownerName: user.name,
    status: "active",
    nextRunAt: nextRunAt(parsed.data),
    issueCount: 0,
    subscriberCount: 0,
    lastRunAt: null,
    lastRunStatus: null,
    createdAt: now,
    updatedAt: now,
  };
  await ref.set(desk);
  // If today's budget is spent the desk still exists and runs on schedule.
  await queueRun(user.id, ref.id, "first");
  refreshAll();
  redirect(`/desks/${ref.id}`);
}

export async function updateDesk(deskId: string, input: unknown): Promise<ActionResult> {
  const { desk } = await ownedDesk(deskId);
  const parsed = deskInputSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await col.desks().doc(deskId).update({
    ...parsed.data,
    nextRunAt: desk.status === "active" ? nextRunAt(parsed.data) : null,
    updatedAt: new Date().toISOString(),
  });
  refreshAll();
  return { notice: "Changes saved." };
}

export async function setDeskStatus(deskId: string, status: DeskStatus): Promise<ActionResult> {
  const { desk } = await ownedDesk(deskId);
  if (!["active", "paused", "archived"].includes(status)) return { error: "Unknown status" };
  await col.desks().doc(deskId).update({
    status,
    nextRunAt: status === "active" ? nextRunAt(desk) : null,
    updatedAt: new Date().toISOString(),
  });
  refreshAll();
  return {};
}

export async function runNow(deskId: string): Promise<ActionResult> {
  const { user, desk } = await ownedDesk(deskId);
  if (desk.status === "archived") return { error: "Restore the desk before running it." };
  const error = await queueRun(user.id, deskId, "manual");
  refreshAll();
  return error ? { error } : { notice: "Run queued." };
}

export async function deleteDesk(deskId: string): Promise<ActionResult> {
  await ownedDesk(deskId);
  await col.desks().doc(deskId).delete();
  await Promise.all(
    [col.runs(), col.briefs(), col.subscriptions(), col.outbox()].map((collection) =>
      deleteAll(collection.where("deskId", "==", deskId)),
    ),
  );
  refreshAll();
  redirect("/desks");
}

export async function reviewBrief(briefId: string, decision: "approve" | "reject"): Promise<ActionResult> {
  const user = await requireUser();
  const ref = col.briefs().doc(briefId);
  const now = new Date().toISOString();

  const result = await db().runTransaction(async (tx) => {
    const brief = fromDoc<Brief>(await tx.get(ref));
    if (!brief || brief.ownerId !== user.id || brief.status !== "in_review") return null;
    const patch =
      decision === "approve"
        ? { status: "published" as const, publishedAt: now }
        : { status: "rejected" as const, publishedAt: null };
    tx.update(ref, patch);
    return { ...brief, ...patch };
  });

  if (!result) return { error: "This brief is no longer waiting for review." };
  if (result.status === "published") {
    const desk = await getDesk(result.deskId);
    // The owner already read it, so only subscribers are notified.
    if (desk) await deliverBrief({ ...desk, emailOwner: false }, result);
  }
  refreshAll();
  return { notice: result.status === "published" ? "Published to subscribers." : "Rejected." };
}

export async function setSubscribed(deskId: string, subscribed: boolean): Promise<ActionResult> {
  const user = await requireUser();
  const deskRef = col.desks().doc(deskId);
  const subRef = col.subscriptions().doc(subscriptionId(user.id, deskId));

  const error = await db().runTransaction(async (tx) => {
    const desk = fromDoc<Desk>(await tx.get(deskRef));
    const existing = (await tx.get(subRef)).exists;
    if (!desk) return "That desk no longer exists.";
    if (subscribed === existing) return null;
    if (subscribed) {
      if (desk.visibility !== "public" || desk.status === "archived") return "That desk is not public.";
      if (desk.ownerId === user.id) return "This is your own desk.";
      tx.set(subRef, { userId: user.id, deskId, email: true, createdAt: new Date().toISOString() });
    } else {
      tx.delete(subRef);
    }
    tx.update(deskRef, { subscriberCount: Math.max(0, desk.subscriberCount + (subscribed ? 1 : -1)) });
    return null;
  });

  refreshAll();
  return error ? { error } : {};
}

export async function setSubscriptionEmail(deskId: string, email: boolean): Promise<ActionResult> {
  const user = await requireUser();
  const ref = col.subscriptions().doc(subscriptionId(user.id, deskId));
  if (!(await ref.get()).exists) return { error: "You are not subscribed to that desk." };
  await ref.update({ email: Boolean(email) });
  revalidatePath("/settings");
  return {};
}
