import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarClock,
  Clock,
  FileText,
  Mail,
  Users,
} from "lucide-react";
import { InitialsAvatar } from "@/components/app/initials-avatar";
import { SampleChip, StatusChip } from "@/components/app/status-chip";
import { BriefCard } from "@/components/brief/brief-card";
import { SubscribeButton } from "@/components/desk/subscribe-button";
import { desks, getBriefsForDesk, getDeskBySlug } from "@/lib/demo-data";

type PageProps = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return desks
    .filter((desk) => desk.visibility === "public")
    .map((desk) => ({ slug: desk.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const desk = getDeskBySlug(slug);
  if (!desk) return { title: "Desk not found" };
  return {
    title: `${desk.title} — a public desk`,
    description: desk.tagline,
  };
}

export default async function PublicDeskPage({ params }: PageProps) {
  const { slug } = await params;
  const desk = getDeskBySlug(slug);

  if (!desk || desk.visibility !== "public") notFound();

  const deskBriefs = getBriefsForDesk(desk.id);
  const latest = deskBriefs[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/discover"
        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        All public desks
      </Link>

      <header className="mt-8 grid gap-10 border-b border-border/70 pb-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">
              Public desk
            </p>
            <span className="text-border-strong">·</span>
            <StatusChip status={desk.status} />
            {desk.isSample ? <SampleChip /> : null}
          </div>

          <h1 className="mt-4 text-balance font-serif text-[48px] leading-[0.98] tracking-[-0.03em] text-foreground sm:text-[64px]">
            {desk.title}
          </h1>
          <p className="mt-4 max-w-[58ch] text-pretty text-[16px] leading-relaxed text-muted-foreground">
            {desk.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="size-3.5 text-faint-foreground" />
              {desk.cadenceLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5 text-faint-foreground" />
              {desk.subscribers > 0
                ? `${desk.subscribers.toLocaleString()} subscribers`
                : "New desk"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText className="size-3.5 text-faint-foreground" />
              {desk.briefCount} briefs
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <SubscribeButton />
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-faint-foreground">
              <Mail className="size-3.5" />
              One email per issue. Unsubscribe anytime.
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
            Curated by
          </p>
          <div className="mt-3 flex items-center gap-3">
            <InitialsAvatar
              initials={desk.curator.initials}
              name={desk.curator.name}
              size="lg"
            />
            <div>
              <p className="text-[13.5px] font-semibold text-foreground">{desk.curator.name}</p>
              <p className="text-[11.5px] text-faint-foreground">{desk.curator.role}</p>
            </div>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
            {desk.curator.bio}
          </p>
          <div className="mt-4 border-t border-border/70 pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
              The standing question
            </p>
            <p className="mt-1.5 text-[12.5px] italic leading-relaxed text-foreground/75">
              &ldquo;{desk.intent}&rdquo;
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {desk.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-border bg-background px-2 py-0.5 text-[10.5px] text-muted-foreground"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </header>

      {latest ? (
        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
                Latest issue
              </p>
              <p className="mt-1 text-[12px] text-muted-foreground">
                Issue {latest.issueNumber} · {latest.publishedLabel}
              </p>
            </div>
            <Link
              href={`/b/${latest.id}`}
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-foreground hover:text-primary"
            >
              Read in full
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <BriefCard brief={latest} desk={desk} />
        </section>
      ) : (
        <section className="mt-10 rounded-2xl border border-dashed border-border-strong bg-surface/50 p-10 text-center">
          <p className="font-serif text-[24px] text-foreground">No briefs yet.</p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            The first issue will arrive after the next scheduled run.
          </p>
        </section>
      )}

      {deskBriefsPreview(desk.id)}
    </div>
  );
}

function deskBriefsPreview(deskId: string) {
  const briefs = getBriefsForDesk(deskId).slice(1);
  if (!briefs.length) return null;

  return (
    <section className="mt-12 border-t border-border/70 pt-8">
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
        Archive
      </p>
      <ul className="mt-2 divide-y divide-border/70">
        {briefs.map((brief) => (
          <li key={brief.id}>
            <Link
              href={`/b/${brief.id}`}
              className="group flex items-baseline justify-between gap-6 py-4"
            >
              <span className="min-w-0">
                <span className="block text-[11px] uppercase tracking-[0.14em] text-faint-foreground">
                  Issue {brief.issueNumber} · {brief.publishedLabel}
                </span>
                <span className="mt-1 block text-balance font-serif text-[20px] leading-snug text-foreground transition-colors group-hover:text-primary">
                  {brief.title}
                </span>
              </span>
              <span className="hidden shrink-0 items-center gap-3 text-[11px] text-faint-foreground sm:flex">
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3" />
                  {brief.readingTimeMin} min
                </span>
                <span>{brief.sources.length} sources</span>
                <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
