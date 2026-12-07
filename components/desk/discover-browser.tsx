"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { DeskCard } from "@/components/desk/desk-card";
import { cn } from "@/lib/utils";
import type { Desk } from "@/shared/types";

const categories = [
  { id: "all", label: "All desks", match: () => true },
  {
    id: "fintech",
    label: "Fintech",
    match: (desk: Desk) => /fintech|payment|bank/i.test(`${desk.title} ${desk.topics.join(" ")}`),
  },
  {
    id: "ai",
    label: "AI & policy",
    match: (desk: Desk) =>
      /\bai\b|artificial intelligence|machine learning|agent|automation/i.test(
        `${desk.title} ${desk.topics.join(" ")}`,
      ),
  },
  {
    id: "climate",
    label: "Climate",
    match: (desk: Desk) =>
      /climate|energy|grid/i.test(`${desk.title} ${desk.intent} ${desk.topics.join(" ")}`),
  },
  {
    id: "biotech",
    label: "Biotech",
    match: (desk: Desk) => /biotech|trial|fda/i.test(`${desk.title} ${desk.topics.join(" ")}`),
  },
];

export function DiscoverBrowser({ desks }: { desks: Desk[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const activeCategory = categories.find((item) => item.id === category) ?? categories[0];
  const normalized = query.trim().toLowerCase();

  const visible = desks
    .filter((desk) => activeCategory.match(desk))
    .filter((desk) =>
      normalized
        ? `${desk.title} ${desk.intent} ${desk.topics.join(" ")}`
            .toLowerCase()
            .includes(normalized)
        : true,
    )
    .sort((a, b) => b.subscriberCount - a.subscriberCount);

  return (
    <section>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-faint-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search desks, topics, questions"
            aria-label="Search public desks"
            className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-9 text-[12.5px] text-foreground outline-none transition-colors placeholder:text-faint-foreground focus:border-border-strong"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-faint-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>

        <p className="text-[11.5px] text-faint-foreground">
          {visible.length} {visible.length === 1 ? "desk" : "desks"}
          {category === "all" ? " in the directory" : ` in ${activeCategory.label}`}
        </p>
      </div>

      <div className="scrollbar-none mt-3 flex gap-1.5 overflow-x-auto pb-1">
        {categories
          .map((item) => ({ ...item, count: desks.filter(item.match).length }))
          .filter((item) => item.id === "all" || item.count > 0)
          .map((item) => {
            const count = item.count;
            const active = item.id === category;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                {item.label}
                <span className={cn("text-[9.5px]", active ? "opacity-60" : "text-faint-foreground")}>
                  {count}
                </span>
              </button>
            );
          })}
      </div>

      {visible.length ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {visible.map((desk) => (
            <DeskCard key={desk.id} desk={desk} href={`/d/${desk.slug}`} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border-strong bg-surface/50 p-10 text-center">
          <p className="font-serif text-[24px] text-foreground">No desk matches that.</p>
          <p className="mx-auto mt-1 max-w-md text-[12.5px] leading-relaxed text-muted-foreground">
            Try a broader topic, or build the desk you were looking for. A private desk takes about
            two minutes.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-4 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-[12px] font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
