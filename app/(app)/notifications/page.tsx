import type { Metadata } from "next";
import Link from "next/link";
import { Settings2 } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { NotificationCenter } from "@/components/app/notification-center";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="What needs you"
        title="Notifications"
        description="Briefs, quiet runs, reviews, and the occasional system note. No per-item pings."
        actions={
          <Link
            href="/settings"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
          >
            <Settings2 className="size-3.5 text-primary" />
            Delivery settings
          </Link>
        }
      />
      <NotificationCenter />
    </div>
  );
}
