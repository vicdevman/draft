"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { createDesk, updateDesk, type ActionResult } from "@/app/actions/desks";
import { buttonClass } from "@/lib/button-class";
import type { DeskInput } from "@/shared/schemas";
import { cn } from "@/lib/utils";

const presets = [
  {
    label: "African fintech",
    title: "African Fintech",
    intent: "What changed in African fintech this week that a founder building payments should know about?",
    topics: "African fintech, payments infrastructure, CBN regulation",
    cadence: "weekly",
  },
  {
    label: "AI & dev tools",
    title: "AI Developer Tooling",
    intent: "What shipped in AI developer tooling that actually matters to a working engineer?",
    topics: "AI developer tools, coding agents, developer infrastructure",
    cadence: "daily",
  },
  {
    label: "Climate capital",
    title: "Climate Capital",
    intent: "Where is climate infrastructure capital moving this week, and what does it signal?",
    topics: "climate infrastructure, energy finance, grid storage",
    cadence: "weekly",
  },
] as const;

const field =
  "mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-[13.5px] font-normal normal-case tracking-normal text-foreground outline-none focus:border-ring focus:ring-3 focus:ring-ring/30";
const labelClass = "block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-faint-foreground";

const split = (value: string) => value.split(/[,\n]/).map((part) => part.trim()).filter(Boolean);

function Select<T extends string | number>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly (readonly [T, string])[];
}) {
  return (
    <label className={labelClass}>
      {label}
      <select value={value} onChange={(e) => onChange(options.find(([v]) => String(v) === e.target.value)![0])} className={field}>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({ label, note, checked, onChange }: { label: string; note: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-surface p-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 size-4 accent-[var(--primary)]" />
      <span>
        <span className="block text-[12.5px] font-medium text-foreground">{label}</span>
        <span className="block text-[11px] text-muted-foreground">{note}</span>
      </span>
    </label>
  );
}

export function DeskForm({ deskId, initial, timezones }: { deskId?: string; initial: DeskInput; timezones: string[] }) {
  const [form, setForm] = useState(initial);
  const [topics, setTopics] = useState(initial.topics.join(", "));
  const [include, setInclude] = useState(initial.includeDomains.join(", "));
  const [exclude, setExclude] = useState(initial.excludeDomains.join(", "));
  const [result, setResult] = useState<ActionResult | null>(null);
  const [pending, startTransition] = useTransition();

  const set = <K extends keyof DeskInput>(key: K, value: DeskInput[K]) => setForm((current) => ({ ...current, [key]: value }));
  const zones = timezones.includes(form.timezone) ? timezones : [form.timezone, ...timezones];

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const input = { ...form, topics: split(topics), includeDomains: split(include), excludeDomains: split(exclude) };
    startTransition(async () => {
      setResult((await (deskId ? updateDesk(deskId, input) : createDesk(input))) ?? null);
    });
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {!deskId ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11.5px] text-muted-foreground">Start from:</span>
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setForm((c) => ({ ...c, title: preset.title, intent: preset.intent, cadence: preset.cadence }));
                setTopics(preset.topics);
              }}
              className="rounded-full border border-border bg-surface px-3 py-1.5 text-[11.5px] font-medium hover:border-border-strong"
            >
              {preset.label}
            </button>
          ))}
        </div>
      ) : null}

      <label className={labelClass}>
        The standing question
        <textarea
          required
          minLength={20}
          maxLength={600}
          rows={3}
          value={form.intent}
          onChange={(e) => set("intent", e.target.value)}
          placeholder="What question should this desk keep answering?"
          className={field}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Desk title
          <input required minLength={3} maxLength={80} value={form.title} onChange={(e) => set("title", e.target.value)} className={field} />
        </label>
        <label className={labelClass}>
          Topics (comma separated, up to 6)
          <input value={topics} onChange={(e) => setTopics(e.target.value)} className={field} />
        </label>
        <label className={labelClass}>
          Only search these domains (optional)
          <input value={include} onChange={(e) => setInclude(e.target.value)} placeholder="techcabal.com" className={field} />
        </label>
        <label className={labelClass}>
          Never use these domains (optional)
          <input value={exclude} onChange={(e) => setExclude(e.target.value)} className={field} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Select label="How often" value={form.cadence} onChange={(v) => set("cadence", v)} options={[["daily", "Daily"], ["weekdays", "Weekdays"], ["weekly", "Weekly (Mondays)"]]} />
        <label className={labelClass}>
          Delivery time
          <input type="time" required value={form.time} onChange={(e) => set("time", e.target.value)} className={field} />
        </label>
        <Select label="Timezone" value={form.timezone} onChange={(v) => set("timezone", v)} options={zones.map((z) => [z, z] as const)} />
        <Select label="Depth" value={form.depth} onChange={(v) => set("depth", v)} options={[["quick", "Quick · 3–5 items"], ["standard", "Standard · 5–8"], ["deep", "Deep · 8–12"]]} />
        <Select label="Voice" value={form.voice} onChange={(v) => set("voice", v)} options={[["wire", "Wire · terse"], ["analyst", "Analyst · context"], ["executive", "Executive · decisions"]]} />
        <Select label="Minimum sources" value={form.minSources} onChange={(v) => set("minSources", v)} options={[2, 3, 4, 5].map((n) => [n, `${n} independent`] as const)} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Select label="Who can read it" value={form.visibility} onChange={(v) => set("visibility", v)} options={[["private", "Private · only you"], ["public", "Public · listed, anyone can subscribe"]]} />
        <Toggle label="Email me new briefs" note="Quiet runs never send email." checked={form.emailOwner} onChange={(v) => set("emailOwner", v)} />
        {form.visibility === "public" ? (
          <Toggle label="Review before publish" note="Subscribers get a brief only after you approve it." checked={form.reviewBeforePublish} onChange={(v) => set("reviewBeforePublish", v)} />
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border/70 pt-5">
        <button type="submit" disabled={pending} className={buttonClass()}>
          {pending ? <Loader2 className="size-3.5 animate-spin" /> : null}
          {deskId ? "Save changes" : "Create desk and run it"}
        </button>
        {result ? (
          <p aria-live="polite" className={cn("text-[12px]", result.error ? "text-destructive" : "text-muted-foreground")}>
            {result.error ?? result.notice}
          </p>
        ) : null}
      </div>
    </form>
  );
}
