import type { DocumentSnapshot, Query } from "firebase-admin/firestore";
import { db } from "./firebase-admin";

export const col = {
  users: () => db().collection("users"),
  desks: () => db().collection("desks"),
  runs: () => db().collection("runs"),
  briefs: () => db().collection("briefs"),
  subscriptions: () => db().collection("subscriptions"),
  outbox: () => db().collection("outbox"),
  feedback: () => db().collection("feedback"),
  system: () => db().collection("system"),
  inbox: (userId: string) => db().collection("users").doc(userId).collection("inbox"),
};

export const subscriptionId = (userId: string, deskId: string) => `${userId}_${deskId}`;

export function fromDoc<T>(snapshot: DocumentSnapshot): T | null {
  return snapshot.exists ? ({ ...snapshot.data(), id: snapshot.id } as T) : null;
}

export async function list<T>(query: Query): Promise<T[]> {
  const snapshot = await query.get();
  return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }) as T);
}

/** Deletes every document a query matches, in batches. */
export async function deleteAll(query: Query): Promise<void> {
  for (;;) {
    const snapshot = await query.limit(400).get();
    if (snapshot.empty) return;
    const batch = db().batch();
    snapshot.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();
  }
}
