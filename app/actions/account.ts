"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminAuth, db } from "@/shared/firebase-admin";
import { profileSchema } from "@/shared/schemas";
import { col, deleteAll, list } from "@/shared/store";
import type { Desk, Subscription } from "@/shared/types";
import { requireUser } from "@/lib/server/auth";
import { SESSION_COOKIE } from "@/lib/session";
import type { ActionResult } from "./desks";

export async function updateProfile(input: unknown): Promise<ActionResult> {
  const user = await requireUser("/settings");
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await col.users().doc(user.id).update(parsed.data);
  const desks = await list<Desk>(col.desks().where("ownerId", "==", user.id));
  await Promise.all(desks.map((desk) => col.desks().doc(desk.id).update({ ownerName: parsed.data.name })));
  revalidatePath("/", "layout");
  return { notice: "Saved." };
}

export async function deleteAccount(confirmation: string): Promise<ActionResult> {
  const user = await requireUser("/settings");
  if (confirmation !== "DELETE") return { error: "Type DELETE to confirm." };

  const desks = await list<Desk>(col.desks().where("ownerId", "==", user.id));
  for (const desk of desks) {
    await col.desks().doc(desk.id).delete();
    await Promise.all(
      [col.runs(), col.briefs(), col.subscriptions(), col.outbox()].map((c) =>
        deleteAll(c.where("deskId", "==", desk.id)),
      ),
    );
  }
  const subs = await list<Subscription>(col.subscriptions().where("userId", "==", user.id));
  for (const sub of subs) {
    await db().runTransaction(async (tx) => {
      const deskRef = col.desks().doc(sub.deskId);
      const desk = await tx.get(deskRef);
      tx.delete(col.subscriptions().doc(sub.id));
      if (desk.exists) tx.update(deskRef, { subscriberCount: Math.max(0, (desk.get("subscriberCount") ?? 1) - 1) });
    });
  }
  await deleteAll(col.outbox().where("userId", "==", user.id));
  await deleteAll(col.feedback().where("userId", "==", user.id));
  await db().recursiveDelete(col.users().doc(user.id));
  await adminAuth().deleteUser(user.id);
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/");
}
