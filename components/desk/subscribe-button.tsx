import Link from "next/link";
import { Bell, Check } from "lucide-react";
import { setSubscribed } from "@/app/actions/desks";
import { ActionButton } from "@/components/ui/action-button";
import { buttonClass } from "@/lib/button-class";

export function SubscribeButton({
  deskId,
  signedIn,
  subscribed,
  returnTo,
}: {
  deskId: string;
  signedIn: boolean;
  subscribed: boolean;
  returnTo: string;
}) {
  if (!signedIn) {
    return (
      <Link href={`/signin?next=${encodeURIComponent(returnTo)}`} className={buttonClass("primary", "px-5 py-3")}>
        <Bell className="size-4" />
        Sign in to subscribe
      </Link>
    );
  }

  return (
    <ActionButton
      action={setSubscribed.bind(null, deskId, !subscribed)}
      variant={subscribed ? "secondary" : "primary"}
      className="px-5 py-3"
    >
      {subscribed ? <Check className="size-4 text-success" /> : <Bell className="size-4" />}
      {subscribed ? "Subscribed · click to leave" : "Subscribe — it's free"}
    </ActionButton>
  );
}
