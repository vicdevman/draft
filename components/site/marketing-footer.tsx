import Link from "next/link";
import { Logo } from "@/components/site/logo";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-[24ch] text-[13px] leading-relaxed text-muted-foreground">
            A desk that reads the internet for you, on schedule.
          </p>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
            Product
          </p>
          <ul className="space-y-2 text-[13px] text-muted-foreground">
            <li>
              <Link href="/inbox" className="hover:text-foreground">
                Inbox
              </Link>
            </li>
            <li>
              <Link href="/desks" className="hover:text-foreground">
                My desks
              </Link>
            </li>
            <li>
              <Link href="/discover" className="hover:text-foreground">
                Discover
              </Link>
            </li>
            <li>
              <Link href="/#pricing" className="hover:text-foreground">
                Pricing
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
            Read
          </p>
          <ul className="space-y-2 text-[13px] text-muted-foreground">
            <li>
              <Link href="/b/b_three_lagos_banks" className="hover:text-foreground">
                Sample brief
              </Link>
            </li>
            <li>
              <Link href="/d/african-fintech" className="hover:text-foreground">
                Sample public desk
              </Link>
            </li>
            <li>
              <span className="cursor-default">The plan (docs/)</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
            Status
          </p>
          <div className="space-y-2 text-[13px] text-muted-foreground">
            <p className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-success" />
              Plan phase · sample data
            </p>
            <p className="max-w-[28ch] leading-relaxed">
              Every brief in this build is illustrative. Nothing here is reporting.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-[12px] text-faint-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Draft. Working name.</p>
          <p>Built for people who get paid to know things.</p>
        </div>
      </div>
    </footer>
  );
}
