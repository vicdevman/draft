import type { Metadata } from "next";
import { DeskBuilder } from "@/components/desk/desk-builder";

export const metadata: Metadata = { title: "New desk" };

export default function NewDeskPage() {
  return <DeskBuilder />;
}
