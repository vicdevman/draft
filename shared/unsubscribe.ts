import { col, fromDoc, subscriptionId } from "./store";
import { readUnsubscribeToken } from "./tokens";
import type { Desk } from "./types";

/** Applies an unsubscribe link. Returns a human-readable result, or null if the link is invalid. */
export async function applyUnsubscribe(token: string): Promise<string | null> {
  const parsed = readUnsubscribeToken(token);
  if (!parsed) return null;
  const { userId, scope } = parsed;
  const userRef = col.users().doc(userId);
  if (!(await userRef.get()).exists) return null;

  if (scope === "all") {
    await userRef.update({ emailEnabled: false });
    return "You will not receive any more brief emails.";
  }

  const desk = fromDoc<Desk>(await col.desks().doc(scope).get());
  if (!desk) return "That desk no longer exists.";
  if (desk.ownerId === userId) {
    await col.desks().doc(desk.id).update({ emailOwner: false });
  } else {
    const ref = col.subscriptions().doc(subscriptionId(userId, desk.id));
    if ((await ref.get()).exists) await ref.update({ email: false });
  }
  return `You will not receive emails from ${desk.title}.`;
}
