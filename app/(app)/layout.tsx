import { AppShell } from "@/components/app/app-shell";
import { requireUser } from "@/lib/server/auth";
import { getOwnDesks } from "@/lib/server/data";
import { col } from "@/shared/store";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const [desks, unread] = await Promise.all([getOwnDesks(user.id), col.inbox(user.id).where("readAt", "==", null).count().get()]);

  return (
    <AppShell
      user={{ name: user.name, isAdmin: user.isAdmin }}
      desks={desks.filter((desk) => desk.status !== "archived").map(({ id, title, status, visibility }) => ({ id, title, status, visibility }))}
      unread={unread.data().count}
    >
      {children}
    </AppShell>
  );
}
