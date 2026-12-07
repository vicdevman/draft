"use client";

import { useState, useTransition } from "react";
import { Download, Loader2, Trash2 } from "lucide-react";
import { deleteAccount, updateProfile } from "@/app/actions/account";
import { signOut } from "@/app/actions/session";
import type { ActionResult } from "@/app/actions/desks";
import { buttonClass } from "@/lib/button-class";
import type { UserProfile } from "@/shared/types";
import { cn } from "@/lib/utils";

const field = "mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-[13px] font-normal normal-case tracking-normal text-foreground outline-none focus:border-ring";
const card = "rounded-2xl border border-border bg-surface p-5";
const heading = "text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground";

export function SettingsPanel({ user, timezones }: { user: UserProfile; timezones: string[] }) {
  const [name, setName] = useState(user.name);
  const [timezone, setTimezone] = useState(user.timezone);
  const [emailEnabled, setEmailEnabled] = useState(user.emailEnabled);
  const [result, setResult] = useState<ActionResult | null>(null);
  const [confirmation, setConfirmation] = useState("");
  const [deleteResult, setDeleteResult] = useState<ActionResult | null>(null);
  const [pending, startTransition] = useTransition();
  const zones = timezones.includes(timezone) ? timezones : [timezone, ...timezones];

  return (
    <div className="space-y-6">
      <form
        className={cn(card, "space-y-4")}
        onSubmit={(event) => {
          event.preventDefault();
          startTransition(async () => setResult(await updateProfile({ name, timezone, emailEnabled })));
        }}
      >
        <p className={heading}>Profile and delivery</p>
        <p className="text-[12px] text-muted-foreground">Signed in as {user.email}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={heading}>
            Name (shown on your public desks)
            <input value={name} onChange={(e) => setName(e.target.value)} className={field} required minLength={2} maxLength={60} />
          </label>
          <label className={heading}>
            Timezone
            <select value={timezone} onChange={(e) => setTimezone(e.target.value)} className={field}>
              {zones.map((zone) => (
                <option key={zone}>{zone}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="flex items-center gap-3 text-[12.5px] text-foreground">
          <input type="checkbox" checked={emailEnabled} onChange={(e) => setEmailEnabled(e.target.checked)} className="size-4 accent-[var(--primary)]" />
          Send me briefs by email
        </label>
        <div className="flex items-center gap-3">
          <button type="submit" disabled={pending} className={buttonClass()}>
            {pending ? <Loader2 className="size-3.5 animate-spin" /> : null}
            Save
          </button>
          {result ? <span className={cn("text-[12px]", result.error ? "text-destructive" : "text-muted-foreground")}>{result.error ?? result.notice}</span> : null}
        </div>
      </form>

      <section className={cn(card, "space-y-4")}>
        <p className={heading}>Your data</p>
        <div className="flex flex-wrap gap-2">
          <a href="/api/export" className={buttonClass("secondary")}>
            <Download className="size-3.5" />
            Download my data (JSON)
          </a>
          <form action={signOut}>
            <button type="submit" className={buttonClass("secondary")}>Sign out</button>
          </form>
        </div>
        <div className="border-t border-border/70 pt-4">
          <p className="text-[12.5px] font-medium text-foreground">Delete account</p>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            Permanently removes your desks, briefs, subscriptions and feedback. Type DELETE to confirm.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <input value={confirmation} onChange={(e) => setConfirmation(e.target.value)} aria-label="Type DELETE to confirm" className="rounded-lg border border-border bg-background px-3 py-2 text-[13px]" />
            <button
              type="button"
              disabled={pending || confirmation !== "DELETE"}
              onClick={() => startTransition(async () => setDeleteResult((await deleteAccount(confirmation)) ?? null))}
              className={buttonClass("danger")}
            >
              <Trash2 className="size-3.5" />
              Delete my account
            </button>
          </div>
          {deleteResult?.error ? <p className="mt-2 text-[12px] text-destructive">{deleteResult.error}</p> : null}
        </div>
      </section>
    </div>
  );
}
