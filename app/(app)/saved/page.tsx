import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Bookmark, Search } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { BriefCard } from "@/components/brief/brief-card";
import { getBriefById, getDeskById } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Saved" };

const highlights = [
  {
    quote:
      "The agent network is becoming the rail, not a distribution channel. If the primitives are converging, the durable advantage moves up the stack.",
    briefId: "b_three_lagos_banks",
    desk: "African Fintech",
    savedAt: "Saved yesterday",
  },
  {
    quote:
      "The cheapest token in the world does not help if your reader times out on half the sources.",
    briefId: "b_inference_costs",
    desk: "AI Developer Tooling",
    savedAt: "Saved Mon 16 Nov",
  },
  {
    quote:
      "When infrastructure lenders arrive, the market stops asking whether storage works and starts asking who can operate it for twenty years.",
    briefId: "b_grid_storage",
    desk: "Climate Capital",
    savedAt: "Saved Fri 14 Nov",
  },
];

const savedBriefs = ["b_three_lagos_banks", "b_inference_costs"]
  .map((id) => getBriefById(id))
  .filter((brief): brief is NonNullable<ReturnType<typeof getBriefById>> => Boolean(brief));

export default function SavedPage() {
  return (
    <div className="space-y-9">
      <PageHeader
        eyebrow="Library"
        title="Saved"
        description="Briefs worth keeping and lines worth returning to. Saved items live here, not in a feed."
        actions={
          <Link
            href="/inbox"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
          >
            <Search className="size-3.5 text-primary" />
            Browse the inbox
          </Link>
        }
      />

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Briefs
            </p>
            <p className="mt-1 text-[12.5px] text-muted-foreground">
              {savedBriefs.length} saved · kept until you remove them
            </p>
          </div>
          <span className="hidden items-center gap-1.5 text-[11px] text-faint-foreground sm:flex">
            <Bookmark className="size-3.5" />
            Saved is private
          </span>
        </div>

        <div className="mt-4 grid gap-4">
          {savedBriefs.map((brief) => {
            const desk = getDeskById(brief.deskId);
            if (!desk) return null;
            return (
              <div key={brief.id}>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.14em] text-faint-foreground">
                  {brief.id === "b_three_lagos_banks" ? "Saved yesterday" : "Saved Mon 16 Nov"}
                </p>
                <BriefCard brief={brief} desk={desk} />
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
            Highlights
          </p>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            A line you kept because it changed how you think about the story.
          </p>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {highlights.map((highlight) => {
            const brief = getBriefById(highlight.briefId);
            return (
              <Link
                key={highlight.quote}
                href={`/b/${highlight.briefId}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
              >
                <p className="border-l-2 border-primary/40 pl-3 font-serif text-[18px] leading-[1.45] text-foreground/90">
                  {highlight.quote}
                </p>
                <div className="mt-4 flex items-end justify-between gap-3 border-t border-border/70 pt-3">
                  <div className="min-w-0">
                    <p className="truncate text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary">
                      {highlight.desk}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-faint-foreground">
                      {brief ? `Issue ${brief.issueNumber} · ` : null}
                      {highlight.savedAt}
                    </p>
                  </div>
                  <ArrowUpRight className="size-3.5 shrink-0 text-faint-foreground transition-colors group-hover:text-foreground" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-border-strong bg-surface/40 px-5 py-6">
        <p className="text-[12.5px] font-semibold text-foreground">A cleaner archive.</p>
        <p className="mt-1 max-w-2xl text-[12px] leading-relaxed text-muted-foreground">
          Save a brief with the button at the top of the reader. Highlights are saved from a single
          line of text. Nothing here is public, and nothing is used to rank what you see.
        </p>
      </section>
    </div>
  );
}
