import { col, list } from "@/shared/store";
import { getUser } from "@/lib/server/auth";

export async function GET() {
  const user = await getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });

  const [desks, briefs, runs, subscriptions, feedback, inbox] = await Promise.all([
    list(col.desks().where("ownerId", "==", user.id)),
    list(col.briefs().where("ownerId", "==", user.id)),
    list(col.runs().where("ownerId", "==", user.id)),
    list(col.subscriptions().where("userId", "==", user.id)),
    list(col.feedback().where("userId", "==", user.id)),
    list(col.inbox(user.id)),
  ]);

  return new Response(JSON.stringify({ profile: user, desks, briefs, runs, subscriptions, feedback, inbox }, null, 2), {
    headers: {
      "content-type": "application/json",
      "content-disposition": 'attachment; filename="draft-export.json"',
      "cache-control": "no-store",
    },
  });
}
