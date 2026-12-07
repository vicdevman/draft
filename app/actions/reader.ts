"use server";

import { revalidatePath } from "next/cache";
import { feedbackSchema } from "@/shared/schemas";
import { col } from "@/shared/store";
import type { FeedbackEntry } from "@/shared/types";
import { requireUser } from "@/lib/server/auth";
import { getBriefFor } from "@/lib/server/data";
import type { ActionResult } from "./desks";

async function inboxRef(briefId: string) {
  const user = await requireUser();
  const found = await getBriefFor(briefId, user.id);
  if (!found) throw new Error("Brief not found");
  return { ref: col.inbox(user.id).doc(briefId), brief: found.brief };
}

export async function markRead(briefId: string) {
  const { ref } = await inboxRef(briefId);
  const snapshot = await ref.get();
  if (!snapshot.exists || snapshot.get("readAt")) return;
  await ref.update({ readAt: new Date().toISOString() });
  revalidatePath("/", "layout");
}

export async function setSaved(briefId: string, saved: boolean): Promise<ActionResult> {
  const { ref, brief } = await inboxRef(briefId);
  const now = new Date().toISOString();
  const exists = (await ref.get()).exists;
  await ref.set(
    {
      briefId,
      deskId: brief.deskId,
      publishedAt: brief.publishedAt ?? brief.createdAt,
      savedAt: saved ? now : null,
      ...(exists ? {} : { readAt: now }),
    },
    { merge: true },
  );
  revalidatePath("/saved");
  return {};
}

export async function submitFeedback(input: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = feedbackSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { briefId, rating, comment, page } = parsed.data;
  if (!rating && comment.length < 3) return { error: "Write a few words first." };
  if (briefId && !(await getBriefFor(briefId, user.id))) return { error: "Brief not found" };

  // One feedback record per person per brief; general feedback is appended.
  const ref = briefId ? col.feedback().doc(`${user.id}_${briefId}`) : col.feedback().doc();
  const entry: Omit<FeedbackEntry, "id"> = {
    userId: user.id,
    userEmail: user.email,
    kind: briefId ? "brief" : "app",
    briefId,
    rating,
    comment,
    page,
    createdAt: new Date().toISOString(),
  };
  await ref.set(entry);
  return { notice: "Thank you. Feedback received." };
}
