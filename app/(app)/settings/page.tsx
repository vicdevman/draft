import Link from "next/link";
import type { Metadata } from "next";
import { setSubscribed, setSubscriptionEmail } from "@/app/actions/desks";
import { FeedbackForm } from "@/components/app/feedback-form";
import { PageHeader } from "@/components/app/page-header";
import { SettingsPanel } from "@/components/app/settings-panel";
import { ActionButton } from "@/components/ui/action-button";
import { timezoneList } from "@/lib/desk-defaults";
import { requireUser } from "@/lib/server/auth";
import { getSubscriptions } from "@/lib/server/data";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser("/settings");
  const subscriptions = await getSubscriptions(user.id);
  const { id, email, name, timezone, emailEnabled, createdAt } = user;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title="Settings" />
      <SettingsPanel user={{ id, email, name, timezone, emailEnabled, createdAt }} timezones={timezoneList()} />

      <section className="rounded-2xl border border-border bg-surface p-5">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">Subscriptions</p>
        {subscriptions.length ? (
          <ul className="mt-2 divide-y divide-border/70">
            {subscriptions.map(({ sub, desk }) => (
              <li key={sub.id} className="flex flex-wrap items-center gap-3 py-3">
                <Link href={`/d/${desk.slug}`} className="min-w-0 flex-1 text-[13px] font-medium">
                  {desk.title}
                  {desk.visibility !== "public" ? <span className="ml-2 text-[11px] text-faint-foreground">no longer public</span> : null}
                </Link>
                <ActionButton action={setSubscriptionEmail.bind(null, desk.id, !sub.email)} variant="secondary">
                  {sub.email ? "Turn email off" : "Turn email on"}
                </ActionButton>
                <ActionButton action={setSubscribed.bind(null, desk.id, false)} variant="danger">Unsubscribe</ActionButton>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[12.5px] text-muted-foreground">
            You are not subscribed to anything. <Link href="/discover" className="font-semibold text-primary">Browse public desks</Link>.
          </p>
        )}
      </section>

      <FeedbackForm />
    </div>
  );
}
