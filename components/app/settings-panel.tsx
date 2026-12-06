"use client";

import { useState } from "react";
import {
  Bell,
  Check,
  Download,
  Globe2,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const sections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "delivery", label: "Delivery", icon: Bell },
  { id: "desk-defaults", label: "Desk defaults", icon: ShieldCheck },
  { id: "data", label: "Data & privacy", icon: Lock },
];

function SettingRow({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-5 py-3.5">
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium text-foreground">{title}</p>
        <p className="mt-0.5 max-w-lg text-[11px] leading-relaxed text-muted-foreground">{note}</p>
      </div>
      <div className="shrink-0 pt-0.5">{children}</div>
    </div>
  );
}

export function SettingsPanel() {
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState(true);
  const [push, setPush] = useState(true);
  const [skip, setSkip] = useState(true);
  const [review, setReview] = useState(true);
  const [digest, setDigest] = useState("daily");
  const [exported, setExported] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  function save() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[176px_minmax(0,1fr)] lg:items-start">
      <nav className="hidden lg:sticky lg:top-24 lg:block" aria-label="Settings sections">
        <ul className="space-y-0.5">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <section.icon className="size-3.5 text-faint-foreground" />
                {section.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-xl border border-border bg-surface p-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
            Plan
          </p>
          <p className="mt-1.5 text-[12px] font-semibold text-foreground">Free · beta</p>
          <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted-foreground">
            Billing is off during the plan phase. Limits exist in code.
          </p>
        </div>
      </nav>

      <div className="min-w-0 space-y-6">
        <section id="profile" className="scroll-mt-24">
          <div className="mb-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Profile
            </p>
            <p className="mt-1 text-[12px] text-muted-foreground">
              Used on the desks you own and in every delivery footer.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3 border-b border-border/70 pb-4">
              <span className="flex size-11 items-center justify-center rounded-full bg-foreground text-[12px] font-semibold text-background">
                TA
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-foreground">Tunde Adeyemi</p>
                <p className="text-[11px] text-faint-foreground">Signed in with Google</p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-border bg-background px-2 py-0.5 text-[9.5px] text-muted-foreground">
                <Check className="size-2.5 text-success" />
                Verified
              </span>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="display-name"
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground"
                >
                  Display name
                </label>
                <input
                  id="display-name"
                  defaultValue="Tunde Adeyemi"
                  className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-[12.5px] text-foreground outline-none focus:border-border-strong"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  defaultValue="tunde@example.com"
                  className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-[12.5px] text-foreground outline-none focus:border-border-strong"
                />
              </div>
              <div>
                <label
                  htmlFor="timezone"
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground"
                >
                  Timezone
                </label>
                <select
                  id="timezone"
                  defaultValue="Africa/Lagos"
                  className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-2.5 text-[12.5px] text-foreground outline-none focus:border-border-strong"
                >
                  {["Africa/Lagos", "Europe/London", "America/New_York", "Asia/Singapore"].map(
                    (zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ),
                  )}
                </select>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-faint-foreground">
                  <Globe2 className="size-3" />
                  All schedules are stored in UTC.
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground">
                  Locale
                </p>
                <div className="mt-1.5 flex h-10 items-center rounded-lg border border-border bg-surface-sunken/60 px-3 text-[12.5px] text-muted-foreground">
                  English (UK)
                </div>
                <p className="mt-1 text-[10px] text-faint-foreground">
                  Multi-language is not in v1.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="delivery" className="scroll-mt-24">
          <div className="mb-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Delivery
            </p>
            <p className="mt-1 text-[12px] text-muted-foreground">
              One digest by default. Notification fatigue is the fastest way to lose a reader.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="divide-y divide-border/70">
              <SettingRow
                title="Email digest"
                note="One calm email per digest. A one-click unsubscribe is in every footer."
              >
                <Switch checked={email} onCheckedChange={setEmail} aria-label="Email digest" />
              </SettingRow>
              <SettingRow
                title="Web push"
                note="Opt-in, only after the first brief. Requires an installed PWA on iOS."
              >
                <Switch checked={push} onCheckedChange={setPush} aria-label="Web push" />
              </SettingRow>
              <SettingRow
                title="WhatsApp"
                note="Later. Opt-in per region, with a separate consent for each desk."
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[9.5px] text-faint-foreground">
                    Coming later
                  </span>
                  <MessageCircle className="size-3.5 text-faint-foreground" />
                </div>
              </SettingRow>
            </div>

            <div className="mt-4 grid gap-3 border-t border-border/70 pt-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="digest"
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground"
                >
                  Digest rhythm
                </label>
                <select
                  id="digest"
                  value={digest}
                  onChange={(event) => setDigest(event.target.value)}
                  className="mt-1.5 h-9 w-full rounded-lg border border-border bg-background px-2.5 text-[12px] text-foreground outline-none focus:border-border-strong"
                >
                  <option value="daily">Daily · 07:00</option>
                  <option value="weekdays">Weekdays · 07:00</option>
                  <option value="weekly">Weekly · Mondays</option>
                  <option value="instant">Instant · per brief</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="quiet-start"
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground"
                >
                  Quiet hours start
                </label>
                <input
                  id="quiet-start"
                  type="time"
                  defaultValue="21:00"
                  className="mt-1.5 h-9 w-full rounded-lg border border-border bg-background px-2.5 text-[12px] text-foreground outline-none focus:border-border-strong"
                />
              </div>
              <div>
                <label
                  htmlFor="quiet-end"
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint-foreground"
                >
                  Quiet hours end
                </label>
                <input
                  id="quiet-end"
                  type="time"
                  defaultValue="07:00"
                  className="mt-1.5 h-9 w-full rounded-lg border border-border bg-background px-2.5 text-[12px] text-foreground outline-none focus:border-border-strong"
                />
              </div>
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-faint-foreground">
              <Mail className="mt-0.5 size-3 shrink-0" />
              Weekly cap: 7 emails and 14 pushes per user. Skipped runs are shown in the inbox, never
              pushed.
            </p>
          </div>
        </section>

        <section id="desk-defaults" className="scroll-mt-24">
          <div className="mb-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Desk defaults
            </p>
            <p className="mt-1 text-[12px] text-muted-foreground">
              Applied to new desks. Existing desks keep their own standards.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="divide-y divide-border/70">
              <SettingRow
                title="Skip rather than pad"
                note="If the evidence pack has fewer sources than the minimum, the desk files a quiet run with a reason."
              >
                <Switch checked={skip} onCheckedChange={setSkip} aria-label="Skip rather than pad" />
              </SettingRow>
              <SettingRow
                title="Review public briefs before publish"
                note="Public desks wait for the curator. After ten clean approvals, auto-publish can be offered."
              >
                <Switch
                  checked={review}
                  onCheckedChange={setReview}
                  aria-label="Review public briefs"
                />
              </SettingRow>
              <SettingRow
                title="Minimum sources"
                note="The trust gate. Below this number, nothing is published."
              >
                <select
                  defaultValue={3}
                  className="h-8 rounded-lg border border-border bg-background px-2 text-[11.5px] text-foreground outline-none"
                  aria-label="Minimum sources"
                >
                  {[2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </SettingRow>
            </div>
          </div>
        </section>

        <section id="data" className="scroll-mt-24">
          <div className="mb-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              Data & privacy
            </p>
            <p className="mt-1 text-[12px] text-muted-foreground">
              Your desks, briefs, and subscriptions are yours. Export or delete them without asking.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[12.5px] font-medium text-foreground">Export your data</p>
                <p className="mt-0.5 max-w-lg text-[11px] leading-relaxed text-muted-foreground">
                  A JSON file with desks, briefs, subscriptions, feedback, and delivery history. The
                  download link expires in 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setExported(true);
                  window.setTimeout(() => setExported(false), 2400);
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-background px-3.5 py-2 text-[12px] font-semibold text-foreground transition-colors hover:bg-accent"
              >
                {exported ? (
                  <Check className="size-3.5 text-success" />
                ) : (
                  <Download className="size-3.5" />
                )}
                {exported ? "Request received" : "Request export"}
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-4 border-t border-border/70 pt-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[12.5px] font-medium text-foreground">Delete account</p>
                <p className="mt-0.5 max-w-lg text-[11px] leading-relaxed text-muted-foreground">
                  Removes your desks, briefs, subscriptions, and personal data. Public issues are
                  removed. This cannot be undone after a 30-day grace period.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmDelete((value) => !value)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[12px] font-semibold transition-colors",
                  confirmDelete
                    ? "border-destructive/40 bg-destructive/10 text-destructive"
                    : "border-border bg-background text-muted-foreground hover:text-destructive",
                )}
              >
                <Trash2 className="size-3.5" />
                {confirmDelete ? "Confirm deletion" : "Delete account"}
              </button>
            </div>

            <p className="mt-4 flex items-start gap-1.5 border-t border-border/70 pt-3 text-[10.5px] leading-relaxed text-faint-foreground">
              <Lock className="mt-0.5 size-3 shrink-0" />
              AI-generated content is labelled in the app and in every email footer. Source text is
              kept for 90 days, then deleted.
            </p>
          </div>
        </section>

        <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-4">
          <p className="text-[10.5px] text-faint-foreground">
            Settings are saved to your profile. Sample build: nothing leaves this page.
          </p>
          <button
            type="button"
            onClick={save}
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
          >
            {saved ? <Check className="size-3.5" /> : null}
            {saved ? "Saved" : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
