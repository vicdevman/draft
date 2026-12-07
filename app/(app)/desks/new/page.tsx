import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { DeskForm } from "@/components/desk/desk-form";
import { newDeskDefaults, timezoneList } from "@/lib/desk-defaults";
import { requireUser } from "@/lib/server/auth";

export const metadata: Metadata = { title: "New desk" };

export default async function NewDeskPage() {
  const user = await requireUser("/desks/new");
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader eyebrow="New desk" title="What should it watch?" description="The first research run starts as soon as you create it." />
      <DeskForm initial={newDeskDefaults(user.timezone)} timezones={timezoneList()} />
    </div>
  );
}
