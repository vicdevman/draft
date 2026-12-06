"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Bookmark,
  Compass,
  Inbox,
  LayoutGrid,
  Plus,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/site/logo";
import { desks } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/inbox", label: "Inbox", icon: Inbox, count: 2 },
  { href: "/desks", label: "My desks", icon: LayoutGrid },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/saved", label: "Saved", icon: Bookmark },
];

const mobileNavigation = [
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/desks", label: "Desks", icon: LayoutGrid },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/settings", label: "Settings", icon: Settings },
];

function isActive(pathname: string, href: string) {
  if (href === "/inbox") return pathname === "/inbox" || pathname.startsWith("/b/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const myDesks = desks.slice(0, 3);

  return (
    <div className="flex min-h-dvh bg-background">
      {/* Desktop rail */}
      <aside className="sticky top-0 hidden h-dvh w-[248px] shrink-0 flex-col border-r border-border/70 bg-sidebar/60 lg:flex">
        <div className="flex h-16 items-center px-5">
          <Logo href="/inbox" />
        </div>

        <div className="px-3">
          <Link
            href="/desks/new"
            className="flex w-full items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5 text-[13px] font-semibold shadow-[0_1px_0_rgba(0,0,0,0.03)] transition-colors hover:bg-accent"
          >
            <span className="inline-flex items-center gap-2">
              <Plus className="size-4 text-primary" />
              New desk
            </span>
            <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-faint-foreground">
              N
            </kbd>
          </Link>
        </div>

        <nav className="mt-6 space-y-1 px-3">
          {navigation.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors",
                  active
                    ? "bg-surface text-foreground shadow-[inset_0_0_0_1px_var(--border)]"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
                )}
              >
                <item.icon
                  className={cn(
                    "size-4",
                    active ? "text-primary" : "text-faint-foreground group-hover:text-muted-foreground",
                  )}
                />
                <span className="flex-1">{item.label}</span>
                {item.count ? (
                  <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                    {item.count}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 px-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
              Your desks
            </p>
            <Link href="/desks" className="text-[11px] text-faint-foreground hover:text-foreground">
              All
            </Link>
          </div>
        </div>

        <div className="mt-2 flex-1 space-y-0.5 overflow-y-auto px-3 pb-3">
          {myDesks.map((desk) => (
            <Link
              key={desk.id}
              href={`/desks/${desk.id}`}
              className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
            >
              <span
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  desk.status === "active"
                    ? "bg-success"
                    : desk.status === "paused"
                      ? "bg-warning"
                      : "bg-border-strong",
                )}
              />
              <span className="truncate">{desk.title}</span>
              {desk.visibility === "private" ? (
                <span className="ml-auto text-[10px] text-faint-foreground">Private</span>
              ) : null}
            </Link>
          ))}
          <Link
            href="/desks/new"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] text-faint-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
          >
            <Plus className="size-3.5" />
            Create a desk
          </Link>
        </div>

        <div className="border-t border-border/70 p-3">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-sidebar-accent"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold text-background">
              TA
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-semibold text-foreground">
                Tunde Adeyemi
              </span>
              <span className="block text-[11px] text-faint-foreground">Free plan</span>
            </span>
            <Settings className="size-3.5 text-faint-foreground" />
          </Link>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-border/70 bg-background/90 px-4 backdrop-blur-xl lg:hidden">
        <Logo href="/inbox" />
        <div className="flex items-center gap-1">
          <Link
            href="/desks/new"
            className="rounded-lg p-2 text-muted-foreground hover:bg-accent"
            aria-label="New desk"
          >
            <Plus className="size-5" />
          </Link>
          <Link
            href="/settings"
            className="flex size-8 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold text-background"
            aria-label="Settings"
          >
            TA
          </Link>
        </div>
      </div>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-border/60 bg-background/80 px-8 backdrop-blur-xl lg:flex">
          <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" />
            <span>2 briefs waiting</span>
            <span className="text-border-strong">·</span>
            <span>Next run in 14 hours</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex w-64 items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-left text-[12.5px] text-faint-foreground transition-colors hover:border-border-strong"
            >
              <Search className="size-3.5" />
              Search briefs, desks…
              <kbd className="ml-auto rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/notifications"
              className="relative rounded-lg border border-border bg-surface p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Notifications"
            >
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />
              <Bell className="size-4" />
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>

        {/* Mobile bottom nav */}
        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-4">
            {mobileNavigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium",
                    active ? "text-foreground" : "text-faint-foreground",
                  )}
                >
                  <item.icon className={cn("size-5", active && "text-primary")} />
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="h-[env(safe-area-inset-bottom)]" />
        </nav>
      </div>
    </div>
  );
}
