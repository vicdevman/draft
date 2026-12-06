import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { SettingsPanel } from "@/components/app/settings-panel";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Your account"
        title="Settings"
        description="Profile, delivery defaults, desk standards, and the data you can take with you."
      />
      <SettingsPanel />
    </div>
  );
}
