"use client";

import { useState } from "react";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  ArrowUpRight,
  Bell,
  CheckCheck,
  CircleSlash,
  FileText,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Notification = {
  id: string;
  kind: "brief" | "quiet" | "review" | "subscriber" | "system";
  title: string;
  body: string;
  time: string;
  href: string;
  unread: boolean;
};

const kindMeta: Record<
  Notification["kind"],
  { icon: ComponentType<{ className?: string }>; label: string }
> = {
  brief: { icon: FileText, label: "New brief" },
  quiet: { icon: CircleSlash, label: "Quiet run" },
  review: { icon: ShieldCheck, label: "Review" },
  subscriber: { icon: UserPlus, label: "Audience" },
  system: { icon: Bell, label: "System" },
};

const initial: Notification[] = [
  {
    id: "n1",
    kind: "brief",
    title: "African Fintech filed issue 24",
    body: "Three Lagos banks shipped the same API in eight days. What the convergence means for anyone building payments.",
    time: "Today · 07:00",
    href: "/b/b_three_lagos_banks",
    unread: true,
  },
  {
    id: "n2",
    kind: "brief",
    title: "AI Developer Tooling filed issue 18",
    body: "Inference got cheaper again. The bottleneck moved to retrieval, evaluation, and the evidence pipeline.",
    time: "Today · 07:00",
    href: "/b/b_inference_costs",
    unread: true,
  },
  {
    id: "n3",
    kind: "quiet",
    title: "Climate Capital had a quiet run",
    body: "Only two independent sources could be read. The desk requires three, so it skipped rather than pad the brief.",
    time: "Thu 13 Nov · 08:01",
    href: "/desks/d_climate_capital",
    unread: false,
  },
  {
    id: "n4",
    kind: "review",
    title: "A brief is waiting for your review",
    body: "AI Policy Brief drafted its first issue. Public desks require approval before subscribers receive it.",
    time: "Wed 12 Nov · 09:14",
    href: "/desks/d_ai_policy",
    unread: false,
  },
  {
    id: "n5",
    kind: "subscriber",
    title: "18 subscribers joined Biotech Signals",
    body: "A daily rollup, not one notification per subscriber. Subscriber identities are never shown.",
    time: "Tue 11 Nov · 18:00",
    href: "/desks/d_biotech_signals",
    unread: false,
  },
  {
    id: "n6",
    kind: "system",
    title: "Delivery defaults updated",
    body: "Web push is now enabled after the first brief. Email remains the default for every new desk.",
    time: "Mon 10 Nov · 11:20",
    href: "/settings",
    unread: false,
  },
];

export function NotificationCenter() {
  const [items, setItems] = useState(initial);
  const unreadCount = items.filter((item) => item.unread).length;

  function markAllRead() {
    setItems((current) => current.map((item) => ({ ...item, unread: false })));
  }

  function markRead(id: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "size-1.5 rounded-full",
              unreadCount ? "bg-primary" : "bg-border-strong",
            )}
          />
          <p className="text-[12px] text-muted-foreground">
            {unreadCount ? (
              <>
                <span className="font-semibold text-foreground">{unreadCount} unread</span> · one
                digest a day by default
              </>
            ) : (
              "All caught up. Nothing needs you right now."
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          disabled={!unreadCount}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-[11.5px] font-medium text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
        >
          <CheckCheck className="size-3.5" />
          Mark all read
        </button>
      </div>

      <section>
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
          Today
        </p>
        <ul className="mt-2 overflow-hidden rounded-2xl border border-border bg-surface">
          {items.slice(0, 2).map((item) => (
            <NotificationRow key={item.id} item={item} onOpen={markRead} />
          ))}
        </ul>
      </section>

      <section>
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
          Earlier this week
        </p>
        <ul className="mt-2 overflow-hidden rounded-2xl border border-border bg-surface">
          {items.slice(2).map((item) => (
            <NotificationRow key={item.id} item={item} onOpen={markRead} />
          ))}
        </ul>
      </section>

      <p className="text-[10.5px] leading-relaxed text-faint-foreground">
        Skipped runs never trigger an email or push by default. Failed runs notify the desk owner
        once, with a fix action. Delivery preferences live in{" "}
        <Link href="/settings" className="font-medium text-foreground/70 hover:text-foreground">
          settings
        </Link>
        .
      </p>
    </div>
  );
}

function NotificationRow({
  item,
  onOpen,
}: {
  item: Notification;
  onOpen: (id: string) => void;
}) {
  const meta = kindMeta[item.kind];
  return (
    <li className="border-b border-border/70 last:border-b-0">
      <Link
        href={item.href}
        onClick={() => onOpen(item.id)}
        className={cn(
          "flex items-start gap-3 px-4 py-4 transition-colors hover:bg-accent/60",
          item.unread && "bg-primary-soft/25",
        )}
      >
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-background">
          <meta.icon className="size-3.5 text-muted-foreground" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
              {meta.label}
            </span>
            {item.unread ? <span className="size-1.5 rounded-full bg-primary" /> : null}
            <span className="ml-auto text-[10px] text-faint-foreground">{item.time}</span>
          </span>
          <span className="mt-1 block text-[12.5px] font-semibold text-foreground">
            {item.title}
          </span>
          <span className="mt-1 block max-w-2xl text-[11.5px] leading-relaxed text-muted-foreground">
            {item.body}
          </span>
        </span>
        <ArrowUpRight className="mt-1 size-3.5 shrink-0 text-faint-foreground" />
      </Link>
    </li>
  );
}
