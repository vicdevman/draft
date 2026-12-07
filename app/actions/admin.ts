"use server";

import { revalidatePath } from "next/cache";
import { col } from "@/shared/store";
import { requireUser } from "@/lib/server/auth";
import type { ActionResult } from "./desks";

/** Moderation: pulls a public desk out of the directory and pauses it. */
export async function unpublishDesk(deskId: string): Promise<ActionResult> {
  const user = await requireUser("/admin");
  if (!user.isAdmin) return { error: "Not allowed" };
  await col.desks().doc(deskId).update({ visibility: "private", status: "paused", nextRunAt: null });
  revalidatePath("/", "layout");
  return {};
}
