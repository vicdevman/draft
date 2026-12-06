import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BriefReader } from "@/components/brief/brief-reader";
import { briefs, getBriefById, getDeskById } from "@/lib/demo-data";

type PageProps = { params: Promise<{ id: string }> };

export const instant = false;

export function generateStaticParams() {
  return briefs.map((brief) => ({ id: brief.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const brief = getBriefById(id);
  if (!brief) return { title: "Brief not found" };
  return {
    title: brief.title,
    description: brief.dek,
    openGraph: {
      title: brief.title,
      description: brief.dek,
      type: "article",
    },
  };
}

export default async function BriefPage({ params }: PageProps) {
  const { id } = await params;
  const brief = getBriefById(id);
  if (!brief) notFound();

  const desk = getDeskById(brief.deskId);
  if (!desk) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <BriefReader brief={brief} desk={desk} />
    </div>
  );
}
