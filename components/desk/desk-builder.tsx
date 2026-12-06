"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarClock,
  Check,
  CheckCircle2,
  FileText,
  Globe2,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { DeskVisibility } from "@/lib/types";

const presets = [
  {
    id: "african-fintech",
    title: "African Fintech",
    label: "African fintech",
    intent:
      "What changed in African fintech this week that a founder building payments should know about?",
    topics: ["African fintech", "payments infrastructure", "CBN regulation"],
    cadence: "weekly" as const,
  },
  {
    id: "ai-tooling",
    title: "AI Developer Tooling",
    label: "AI & dev tools",
    intent:
      "What shipped in AI developer tooling today that actually matters to a working engineer?",
    topics: ["AI dev tools", "agents", "developer infrastructure"],
    cadence: "daily" as const,
  },
  {
    id: "climate-capital",
    title: "Climate Capital",
    label: "Climate capital",
    intent:
      "Where is climate infrastructure capital moving this week, and what does it signal for the next twelve months?",
    topics: ["climate infrastructure", "energy finance", "grid storage"],
    cadence: "weekly" as const,
  },
  {
    id: "blank",
    title: "",
    label: "Start blank",
    intent: "",
    topics: [],
    cadence: "weekly" as const,
  },
];

const cadences = [
  { id: "daily" as const, label: "Daily", note: "Seven mornings a week." },
  { id: "weekdays" as const, label: "Weekdays", note: "Monday to Friday, same time." },
  { id: "weekly" as const, label: "Weekly", note: "A Monday morning habit." },
];

const depths = [
  { id: "quick" as const, label: "Quick", note: "3–5 items" },
  { id: "standard" as const, label: "Standard", note: "5–8 items" },
  { id: "deep" as const, label: "Deep", note: "8–12 + analysis" },
];

const voices = [
  { id: "wire" as const, label: "Wire", note: "Terse, factual" },
  { id: "analyst" as const, label: "Analyst", note: "Context and consequence" },
  { id: "executive" as const, label: "Executive", note: "Decisions first" },
];

const timezones = ["Africa/Lagos", "Europe/London", "America/New_York", "Asia/Singapore"];

const steps = ["The question", "The rhythm", "The shape"];

type Cadence = (typeof cadences)[number]["id"];
type Depth = (typeof depths)[number]["id"];
type Voice = (typeof voices)[number]["id"];

export function DeskBuilder() {
  const [step, setStep] = useState(0);
  const [created, setCreated] = useState(false);

  const [preset, setPreset] = useState("blank");
  const [title, setTitle] = useState("");
  const [intent, setIntent] = useState("");
  const [topics, setTopics] = useState<string[]>([]);

  const [cadence, setCadence] = useState<Cadence>("weekly");
  const [time, setTime] = useState("07:00");
  const [timezone, setTimezone] = useState("Africa/Lagos");
  const [depth, setDepth] = useState<Depth>("standard");
  const [voice, setVoice] = useState<Voice>("analyst");

  const [visibility, setVisibility] = useState<DeskVisibility>("private");
  const [email, setEmail] = useState(true);
  const [push, setPush] = useState(false);
  const [inApp, setInApp] = useState(true);
  const [minSources, setMinSources] = useState(3);
  const [review, setReview] = useState(true);

  const intentReady = intent.trim().length >= 20;
  const titleReady = title.trim().length >= 3;
  const canContinue = step === 0 ? intentReady && titleReady : true;

  function choosePreset(next: (typeof presets)[number]) {
    setPreset(next.id);
    setTitle(next.title);
    setIntent(next.intent);
    setTopics(next.topics);
    setCadence(next.cadence);
  }

  if (created) {
    return (
      <div className="mx-auto max-w-2xl py-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <CheckCircle2 className="size-3.5 text-success" />
          Sample flow · nothing saved
        </p>

        <h1 className="mt-6 text-balance font-serif text-[42px] leading-[1.02] tracking-[-0.03em] text-foreground sm:text-[54px]">
          Your desk is in the queue.
        </h1>
        <p className="mt-4 text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
          In the live product, the first run starts immediately and usually files a brief in 60–90
          seconds. If the evidence is thin, it will say so instead of padding.
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
            Desk preview
          </p>
          <h2 className="mt-2 font-serif text-[27px] leading-tight text-foreground">
            {title || "Untitled desk"}
          </h2>
          <p className="mt-2 text-[13px] italic leading-relaxed text-muted-foreground">
            &ldquo;{intent}&rdquo;
          </p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="size-3.5 text-faint-foreground" />
              {cadences.find((item) => item.id === cadence)?.label} · {time}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {visibility === "public" ? (
                <Globe2 className="size-3.5 text-primary" />
              ) : (
                <Lock className="size-3.5 text-faint-foreground" />
              )}
              {visibility === "public" ? "Public desk" : "Private desk"}
            </span>
            <span>{topics.length} topics</span>
          </div>
        </div>

        <div className="mt-6 space-y-3 rounded-2xl border border-border bg-surface-sunken/50 p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
            What happens next
          </p>
          {[
            "The scout searches the open web against your standing question.",
            "The reader harvests 5–12 sources into a numbered evidence pack.",
            "The writer drafts with no web access. A fresh audit cuts what the sources do not support.",
          ].map((line, index) => (
            <div key={line} className="flex items-start gap-2.5">
              <span className="mt-0.5 font-mono text-[10px] text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[12px] leading-relaxed text-muted-foreground">{line}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/inbox"
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
          >
            Go to the inbox
            <ArrowRight className="size-3.5" />
          </Link>
          <Link
            href="/desks"
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-[12.5px] font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Back to desks
          </Link>
          <button
            type="button"
            onClick={() => {
              setCreated(false);
              setStep(2);
            }}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Edit this desk
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div>
        <Link
          href="/desks"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          All desks
        </Link>

        <div className="mt-5 flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-faint-foreground">
              New desk
            </p>
            <h1 className="mt-1.5 font-serif text-[34px] leading-[1.05] tracking-[-0.025em] text-foreground sm:text-[40px]">
              What should it watch?
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {steps.map((label, index) => (
              <div key={label} className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full border text-[10px] font-semibold",
                    index === step
                      ? "border-foreground bg-foreground text-background"
                      : index < step
                        ? "border-primary/40 bg-primary-soft text-primary"
                        : "border-border bg-surface text-faint-foreground",
                  )}
                >
                  {index < step ? <Check className="size-3" /> : index + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-[11px] sm:block",
                    index === step ? "font-medium text-foreground" : "text-faint-foreground",
                  )}
                >
                  {label}
                </span>
                {index < steps.length - 1 ? (
                  <span className="mx-0.5 h-px w-4 bg-border" aria-hidden="true" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <div className="min-w-0">
          {step === 0 ? (
            <section className="space-y-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  Start from a desk
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {presets.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => choosePreset(item)}
                      className={cn(
                        "rounded-xl border px-3.5 py-3 text-left transition-colors",
                        preset === item.id
                          ? "border-primary/50 bg-primary-soft/50"
                          : "border-border bg-surface hover:border-border-strong",
                      )}
                    >
                      <span className="flex items-center justify-between">
                        <span className="text-[12.5px] font-semibold text-foreground">
                          {item.label}
                        </span>
                        {preset === item.id ? (
                          <Check className="size-3.5 text-primary" />
                        ) : null}
                      </span>
                      <span className="mt-0.5 block text-[10.5px] leading-relaxed text-muted-foreground">
                        {item.id === "blank"
                          ? "Write your own standing question."
                          : item.topics.slice(0, 2).join(" · ")}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-end justify-between gap-4">
                  <Label
                    htmlFor="intent"
                    className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground"
                  >
                    The standing question
                  </Label>
                  <span
                    className={cn(
                      "text-[10.5px]",
                      intentReady ? "text-faint-foreground" : "text-destructive",
                    )}
                  >
                    {intent.trim().length}/20 minimum
                  </span>
                </div>
                <Textarea
                  id="intent"
                  value={intent}
                  onChange={(event) => setIntent(event.target.value)}
                  placeholder="What question should this desk keep answering?"
                  className="mt-2 min-h-28 rounded-xl border-border bg-surface px-3.5 py-3 text-[14px] leading-relaxed placeholder:text-faint-foreground"
                />
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                  One or two sentences. A question works better than a keyword list.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px]">
                <div>
                  <Label
                    htmlFor="title"
                    className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground"
                  >
                    Desk title
                  </Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Name this desk"
                    className="mt-2 h-11 rounded-xl border-border bg-surface px-3.5 text-[13.5px] placeholder:text-faint-foreground"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                    Topics
                  </p>
                  <div className="mt-2 flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-border bg-surface px-2.5 py-2">
                    {topics.length ? (
                      topics.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground"
                        >
                          {topic}
                        </span>
                      ))
                    ) : (
                      <span className="text-[11px] text-faint-foreground">Suggested later</span>
                    )}
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {step === 1 ? (
            <section className="space-y-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  How often
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {cadences.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCadence(item.id)}
                      className={cn(
                        "rounded-xl border px-3.5 py-3 text-left transition-colors",
                        cadence === item.id
                          ? "border-primary/50 bg-primary-soft/50"
                          : "border-border bg-surface hover:border-border-strong",
                      )}
                    >
                      <span className="flex items-center justify-between">
                        <span className="text-[12.5px] font-semibold text-foreground">
                          {item.label}
                        </span>
                        {cadence === item.id ? <Check className="size-3.5 text-primary" /> : null}
                      </span>
                      <span className="mt-0.5 block text-[10.5px] leading-relaxed text-muted-foreground">
                        {item.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label
                    htmlFor="time"
                    className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground"
                  >
                    Delivery time
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className="mt-2 h-11 rounded-xl border-border bg-surface px-3.5 text-[13.5px] placeholder:text-faint-foreground"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="timezone"
                    className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground"
                  >
                    Timezone
                  </Label>
                  <select
                    id="timezone"
                    value={timezone}
                    onChange={(event) => setTimezone(event.target.value)}
                    className="mt-2 h-11 w-full rounded-xl border border-border bg-surface px-3 text-[13px] text-foreground outline-none focus:border-ring focus:ring-3 focus:ring-ring/40"
                  >
                    {timezones.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  Depth
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {depths.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDepth(item.id)}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-left transition-colors",
                        depth === item.id
                          ? "border-primary/50 bg-primary-soft/50"
                          : "border-border bg-surface hover:border-border-strong",
                      )}
                    >
                      <span className="block text-[12px] font-semibold text-foreground">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-muted-foreground">
                        {item.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  Voice
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {voices.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setVoice(item.id)}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-left transition-colors",
                        voice === item.id
                          ? "border-primary/50 bg-primary-soft/50"
                          : "border-border bg-surface hover:border-border-strong",
                      )}
                    >
                      <span className="block text-[12px] font-semibold text-foreground">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-muted-foreground">
                        {item.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface-sunken/50 p-4">
                <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-foreground">
                  <CalendarClock className="size-3.5 text-primary" />
                  First run starts immediately
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  The schedule begins after the first brief. The first run does not count against any
                  plan limit.
                </p>
              </div>
            </section>
          ) : null}

          {step === 2 ? (
            <section className="space-y-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  Who can read it
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {[
                    {
                      id: "private" as const,
                      icon: Lock,
                      title: "Private",
                      note: "Only you. A personal research assistant. You can publish it later.",
                    },
                    {
                      id: "public" as const,
                      icon: Globe2,
                      title: "Public",
                      note: "A page anyone can subscribe to. Review is required before publish.",
                    },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setVisibility(option.id)}
                      className={cn(
                        "rounded-xl border p-4 text-left transition-colors",
                        visibility === option.id
                          ? "border-primary/50 bg-primary-soft/45"
                          : "border-border bg-surface hover:border-border-strong",
                      )}
                    >
                      <span className="flex items-center justify-between">
                        <option.icon
                          className={cn(
                            "size-4",
                            visibility === option.id ? "text-primary" : "text-faint-foreground",
                          )}
                        />
                        {visibility === option.id ? (
                          <Check className="size-3.5 text-primary" />
                        ) : null}
                      </span>
                      <span className="mt-3 block text-[13px] font-semibold text-foreground">
                        {option.title}
                      </span>
                      <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
                        {option.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                  Delivery
                </p>
                <div className="mt-2 divide-y divide-border/70">
                  {[
                    {
                      label: "In-app inbox",
                      note: "The canonical record",
                      icon: FileText,
                      checked: inApp,
                      onChange: setInApp,
                    },
                    {
                      label: "Email digest",
                      note: "One calm email per brief",
                      icon: Mail,
                      checked: email,
                      onChange: setEmail,
                    },
                    {
                      label: "Web push",
                      note: "Opt-in. Ask after the first brief.",
                      icon: Bell,
                      checked: push,
                      onChange: setPush,
                    },
                  ].map((channel) => (
                    <div key={channel.label} className="flex items-center gap-3 py-3">
                      <channel.icon className="size-3.5 text-faint-foreground" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-medium text-foreground">{channel.label}</p>
                        <p className="text-[10.5px] text-muted-foreground">{channel.note}</p>
                      </div>
                      <Switch
                        checked={channel.checked}
                        onCheckedChange={channel.onChange}
                        aria-label={channel.label}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-surface p-4">
                  <Label
                    htmlFor="min-sources"
                    className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground"
                  >
                    Minimum sources
                  </Label>
                  <select
                    id="min-sources"
                    value={minSources}
                    onChange={(event) => setMinSources(Number(event.target.value))}
                    className="mt-2 h-9 w-full rounded-lg border border-border bg-background px-2.5 text-[12.5px] text-foreground outline-none focus:border-ring"
                  >
                    {[2, 3, 4, 5].map((value) => (
                      <option key={value} value={value}>
                        {value} independent sources
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-faint-foreground">
                    Below this, the desk skips rather than pads.
                  </p>
                </div>

                <div className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                      Review before publish
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                      {visibility === "public"
                        ? "Public briefs wait for your approval. Recommended."
                        : "Not needed while the desk is private."}
                    </p>
                  </div>
                  <Switch
                    checked={visibility === "public" ? review : false}
                    disabled={visibility === "private"}
                    onCheckedChange={setReview}
                    aria-label="Review before publish"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface-sunken/50 p-4">
                <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-foreground">
                  <Sparkles className="size-3.5 text-primary" />
                  The trust contract
                </p>
                <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-muted-foreground">
                  <li>Retrieval and writing are separate calls. The writer has no web access.</li>
                  <li>Every claim links to a numbered source in a fresh-context audit.</li>
                  <li>If nothing clears the bar, the desk files a quiet run with a reason.</li>
                </ul>
              </div>
            </section>
          ) : null}

          <div className="mt-7 flex items-center justify-between border-t border-border/70 pt-5">
            <button
              type="button"
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground disabled:invisible"
            >
              <ArrowLeft className="size-3.5" />
              Back
            </button>

            <div className="flex items-center gap-3">
              {step === 0 && !canContinue ? (
                <span className="hidden text-[10.5px] text-faint-foreground sm:block">
                  A title and a 20-character question to continue.
                </span>
              ) : null}
              {step < 2 ? (
                <button
                  type="button"
                  onClick={() => setStep((value) => Math.min(2, value + 1))}
                  disabled={!canContinue}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continue
                  <ArrowRight className="size-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCreated(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-[12.5px] font-semibold text-background transition-opacity hover:opacity-90"
                >
                  Build my desk
                  <ArrowRight className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-faint-foreground">
                Preview
              </p>
              <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[9.5px] text-faint-foreground">
                Not saved
              </span>
            </div>

            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
              {visibility === "public" ? "Public desk" : "Private desk"}
            </p>
            <h2 className="mt-1 text-balance font-serif text-[24px] leading-[1.12] text-foreground">
              {title.trim() || "Your desk title"}
            </h2>
            <p className="mt-2 line-clamp-3 text-[11.5px] italic leading-relaxed text-muted-foreground">
              {intent.trim() || "Your standing question appears here."}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {topics.length ? (
                topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-border bg-background px-2 py-0.5 text-[9.5px] text-muted-foreground"
                  >
                    {topic}
                  </span>
                ))
              ) : (
                <span className="text-[10px] text-faint-foreground">
                  Topics are suggested from the question.
                </span>
              )}
            </div>

            <dl className="mt-4 space-y-2 border-t border-border/70 pt-3 text-[10.5px]">
              {[
                ["Cadence", cadences.find((item) => item.id === cadence)?.label ?? "Weekly"],
                ["Time", `${time} · ${timezone}`],
                ["Depth", depths.find((item) => item.id === depth)?.label ?? "Standard"],
                ["Voice", voices.find((item) => item.id === voice)?.label ?? "Analyst"],
                ["Sources", `Min ${minSources}`],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3">
                  <dt className="text-faint-foreground">{label}</dt>
                  <dd className="truncate font-medium text-foreground/80">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 border-t border-border/70 pt-3 text-[10px] leading-relaxed text-faint-foreground">
              {visibility === "public"
                ? "Public desks get a shareable page, subscriber count, and review before publish."
                : "Private desks are invisible to others, including by direct URL."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
