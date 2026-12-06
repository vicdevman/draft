# 03 · Product Requirements — v1

> **Ship the smallest product that proves one thing: a person will change their information habit because a desk is better than the mess.**

---

## 1. Goals

| # | Goal | Measure |
|---|---|---|
| G1 | A new user gets a useful first brief in under 3 minutes | Time-to-first-brief p50 < 3 min |
| G2 | A private desk becomes a weekly habit | D7 ≥ 30%, D30 ≥ 20% of activated users |
| G3 | The output is trusted | ≥ 60% of brief ratings "useful"; < 2% unsubscribe/mo |
| G4 | A public desk can acquire subscribers | ≥ 30% of public desks reach 50 subscribers in 60 days |
| G5 | The unit economics work | Cost per brief < $0.15 at p50; gross margin > 75% |
| G6 | The system can skip honestly | ≥ 90% of skipped runs show a human-readable reason |

## 2. Non-goals for v1

- Billing, invoices, payouts
- Team workspaces and roles
- Native mobile apps
- WhatsApp, Telegram, Slack delivery
- Comments, likes, social graph
- Full-text search
- Custom domains
- Audio briefs
- Multi-language UI
- Third-party API
- Automated publishing without human approval for public desks

---

## 3. Roles

| Role | Description | Can do |
|---|---|---|
| **Visitor** | Not signed in | Browse public desk pages, read sample briefs, subscribe (email + magic link) |
| **Member** | Signed in | Own private desks, subscribe to public desks, read inbox, save, give feedback |
| **Curator** | A member with at least one public desk | Everything a member can, plus publish, edit framing, see desk analytics |
| **Admin** | Internal | Review public desks, moderate, feature, inspect runs, kill switch |

---

## 4. Object lifecycle

### Desk

```
                    ┌─────────────┐
                    │   DRAFT     │  created, not scheduled
                    └──────┬──────┘
                           │ activate
                           ▼
                    ┌─────────────┐        pause        ┌─────────────┐
                    │   ACTIVE    │ ◀──────────────────▶│   PAUSED    │
                    └──────┬──────┘                     └─────────────┘
                           │ publish (public)
                           ▼
                    ┌─────────────┐
                    │  PUBLISHED  │  visible, subscribable
                    └──────┬──────┘
                           │ archive
                           ▼
                    ┌─────────────┐
                    │  ARCHIVED   │  read-only, no runs
                    └─────────────┘
```

### Run

```
queued → running → ready        (a brief was filed)
                 → skipped      (nothing cleared the bar; reason recorded)
                 → failed       (error; retryable)
                 → cancelled    (user or system)
```

### Brief

```
generated → in_review (public desks, approval on)
          → published
          → archived
```

Private desks skip review: a private brief is published to the owner immediately.

---

## 5. Core flows

### 5.1 First-run onboarding (target: 90 seconds)

```
Landing page
   │  "Create your first desk"
   ▼
Sign in (Google / email magic link)
   │
   ▼
┌─────────────────────────────────────────────────────────────┐
│  What should your desk watch?                               │
│                                                             │
│  [ African fintech ]  [ AI developer tools ]  [ Climate ]   │
│  [ Biotech ]  [ Design ]  [ Write your own... ]             │
│                                                             │
│  "Tell us in a sentence what you want to know."             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ What changed in African fintech this week that a      │  │
│  │ founder should know about?                            │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  How often?   (•) Daily  ( ) Weekly  ( ) Twice a week       │
│  When?        [ 07:00 ]  [ Africa/Lagos ▾ ]                 │
│                                                             │
│              [ Build my desk → ]                            │
└─────────────────────────────────────────────────────────────┘
   │
   ▼
Desk created → first run starts immediately
   │
   ▼
"Your first brief is being researched. Usually 60–90 seconds."
   │  (live progress: scouting 12 sources → reading 6 → writing)
   ▼
Brief lands in inbox + email
```

**Rules**

- If the user picks a preset, prefill title, intent, topics, and 3–5 source domains.
- The first run is **forced** and does not count against limits.
- The user can leave the progress screen; the brief will be in the inbox.
- If the first run skips, show the reason and offer a one-click widening ("Add 2 sources" / "Broaden the topic").
- Never block the first brief behind email verification. Use the session; verify later.

### 5.2 Create a desk (returning user)

Fields, in order of importance:

| Field | Required | Default | Notes |
|---|---|---|---|
| **Question / intent** | Yes | — | Free text, 1–2 sentences. This is the soul of the desk. |
| **Title** | Yes | Derived from intent | Public-facing. 3–60 chars. |
| **Topics / keywords** | Yes | Suggested | Chips. 3–10. Used for search queries. |
| **Sources** | No | Auto | Domain allowlist, RSS feeds, specific URLs. "Auto" uses the open web + curated source packs. |
| **Exclusions** | No | Empty | Topics, domains, or phrases to avoid. |
| **Cadence** | Yes | Daily 07:00 | Daily / weekdays / weekly / custom. Timezone-aware. |
| **Depth** | Yes | Standard | Quick (3–5 items) / Standard (5–8) / Deep (8–12 + analysis). |
| **Voice** | Yes | Analyst | Wire / Analyst / Conversational / Executive. |
| **Visibility** | Yes | Private | Private / Public. Public triggers review. |
| **Standards** | No | Defaults | Min sources (3), skip rather than pad (on), approval before publish (on for public). |
| **Delivery** | Yes | In-app + email | Push opt-in after first brief. |

**Validation**

- Intent must be at least 20 characters and contain a verb or question.
- Cadence cannot be more often than hourly.
- Public desks require a title, a 40–200 char description, and an avatar/cover.
- Duplicate desk detection: warn if the user already owns a desk with >70% intent similarity.

### 5.3 A scheduled run

```
Cloud Scheduler (every 5 min)
   → find desks where status=active and nextRunAt <= now
   → enqueue one task per desk (idempotency key = deskId + scheduledAt)
   → Cloud Run engine:
       1. load desk + owner context + ledger
       2. scout sources
       3. normalize + dedupe
       4. rank against intent
       5. gate: skip if nothing clears the bar
       6. harvest evidence
       7. gate: skip if < min sources
       8. synthesize brief (no web access)
       9. audit claims (fresh context)
      10. compose + store brief
      11. public desk with approval → in_review; else published
      12. fan out deliveries (email/push/in-app)
      13. update nextRunAt, usage, ledger
```

**Run budgets**

- Hard cap per run: 8 minutes wall clock, $0.50 estimated cost.
- On cap: stop, mark `failed` with a reason, retry once with a cheaper profile.
- On two consecutive failures: pause the desk and notify the owner.

### 5.4 Review and publish (public desks)

```
Brief generated
   │
   ▼
Owner notification: "Your desk has a brief ready for review."
   │
   ▼
Studio → Brief preview (rendered as subscribers will see it)
   │  edit title / dek / item order / remove an item / add a note
   │  sources visible in a rail
   ▼
[ Publish now ]   [ Schedule for 07:00 ]   [ Discard ]
   │
   ▼
Subscribers receive it
```

**Rules**

- Editing changes presentation, not facts. If the owner removes a source, the claims citing it are flagged.
- The owner can add a "curator's note" at the top; it is clearly attributed.
- Discard requires a reason (quality / wrong story / duplicate / other).
- After 10 consecutive approved briefs with no edits, offer auto-publish.

### 5.5 Subscribe to a public desk

```
Public desk page (/d/african-fintech)
   │  shows: description, curator, cadence, subscriber count,
   │         last 3 briefs (or teasers), sample brief
   ▼
[ Subscribe — it's free ]
   │
   ├── signed in → one click → choose channels → done
   └── not signed in → email → magic link → confirm → done
   ▼
Preferences: email (default on), push (opt-in), digest (daily/weekly)
```

**Rules**

- No account wall before seeing value. The first brief is readable in full.
- Subscribing is one click for signed-in users; no form.
- Double opt-in for email (compliance + deliverability).
- One-click unsubscribe in every email, no login required.
- Subscriber count is public; subscriber identity is not.

### 5.6 Read a brief

The brief is the product. Its structure is fixed:

```
┌────────────────────────────────────────────────────────────┐
│  AFRICAN FINTECH                            Issue #24      │
│  Three Lagos banks shipped the same API in eight days.     │
│  What it means for anyone building payments.               │
│                                                            │
│  By Tunde · 17 Nov · 6 min read · 9 sources                │
├────────────────────────────────────────────────────────────┤
│  WHAT CHANGED                                              │
│  2–3 sentences. The single most important movement.        │
│                                                            │
│  1. The convergence nobody announced                       │
│     [summary paragraph with inline citations]              │
│     → Why it matters: [one sentence]                       │
│     → Watch: [what to look for next]                       │
│     Sources: Moniepoint announcement · CBN circular · ...  │
│                                                            │
│  2. ...                                                    │
│                                                            │
├────────────────────────────────────────────────────────────┤
│  THE PATTERN                                               │
│  One short analytical paragraph connecting the items.      │
├────────────────────────────────────────────────────────────┤
│  WHAT WE SKIPPED                                           │
│  Two weak signals we did not include, and why.             │
├────────────────────────────────────────────────────────────┤
│  SOURCES                                                   │
│  9 sources · 7 publishers · read 16 Nov 2026               │
│  [ expand full source list with dates and links ]          │
├────────────────────────────────────────────────────────────┤
│  Was this useful?  [ Yes ]  [ Sort of ]  [ No ]            │
│  [ Save ]  [ Share ]  [ Manage desk ]                      │
└────────────────────────────────────────────────────────────┘
```

**Rules**

- Every factual claim has an inline citation linking to a source.
- The "What we skipped" section is optional but encouraged; it is a trust signal.
- Reading time is estimated from word count at 220 wpm.
- The reader can open the source in a new tab with a clear "leaves Draft" indicator.
- No infinite scroll, no related-content carousel, no ads in v1.

### 5.7 Feedback

| Signal | Where | Used for |
|---|---|---|
| Useful? Yes / Sort of / No | End of brief | Quality score, curator alert |
| Save | Brief actions | Personal archive, ranking signal |
| Source click | Inline citation | Source quality signal |
| Read depth | Client-side milestone (25/50/90%) | Engagement, not surveillance |
| Unsubscribe reason | Unsubscribe flow | Product learning |
| "This is wrong" | Report link | Trust & safety, correction flow |

---

## 6. Screen inventory

### 6.1 Public / marketing

| Route | Screen | Key elements |
|---|---|---|
| `/` | Landing | Hero, sample brief, how it works, public desks, pricing teaser, CTA |
| `/discover` | Desk directory | Categories, featured desks, search (v1.1), subscribe |
| `/d/[slug]` | Public desk | Description, curator, cadence, subscribe, brief archive |
| `/b/[id]` | Public brief | Full brief, sources, subscribe CTA, share |
| `/pricing` | Pricing | Free/Pro/Creator (waitlist for paid in v1) |
| `/login` | Auth | Google, email magic link |
| `/legal/*` | Legal | Privacy, terms, AI disclosure |

### 6.2 App

| Route | Screen | Key elements |
|---|---|---|
| `/inbox` | Inbox | Briefs grouped by day/desk, unread, filters, quiet runs |
| `/desks` | My desks | Cards: status, cadence, next run, subscribers, last brief |
| `/desks/new` | Create desk | 3-step wizard with live preview |
| `/desks/[id]` | Desk Studio | Overview, schedule, sources, voice, standards, runs, audience |
| `/desks/[id]/runs` | Run history | Timeline, status, cost, evidence, skip reason |
| `/desks/[id]/audience` | Subscribers (public) | Count, growth, channels, top briefs |
| `/b/[id]` (app) | Brief reader | Same as public, plus save/feedback/manage |
| `/saved` | Saved | Saved briefs and items |
| `/settings` | Settings | Profile, timezone, channels, quiet hours, data/export/delete |
| `/notifications` | Notification center | In-app list, mark read, preferences |
| `/onboarding` | First run | Topic picker, intent, cadence, progress |

### 6.3 Internal

| Route | Screen | Key elements |
|---|---|---|
| `/admin/desks` | Desk review | Pending public desks, quality checks, approve/reject |
| `/admin/runs` | Run inspector | Filter by failed/skipped, cost, duration, error |
| `/admin/flags` | Kill switches | Disable engine, disable public publishing, per-provider toggles |

---

## 7. Notification rules

Notification fatigue is the #1 churn risk. The rules are opinionated.

| Rule | Default |
|---|---|
| **One digest per user per day** | On. All desks batched into a single 07:00 email/push unless the user chooses per-desk. |
| **Per-desk push** | Off by default. Opt-in in desk settings. |
| **Instant alerts** | Only for "watchlist" desks, max 3/day. |
| **Quiet hours** | 21:00–07:00 local, configurable. |
| **Weekly cap** | 7 emails, 14 pushes per user. |
| **Skipped runs** | No push/email by default; shown in inbox as a quiet row. |
| **Failed runs** | Notify the owner only, once, with a fix action. |
| **New subscriber** | Notify the curator (daily rollup, not per subscriber). |
| **Payment/receipt** | Transactional, always sent (future). |

**Channel priority**

1. In-app inbox (always, canonical)
2. Email (default on for briefs)
3. Web push (opt-in, for time-sensitive desks)
4. WhatsApp (future, opt-in, region-specific)

---

## 8. States

Every screen needs these. Design them explicitly.

| State | Copy pattern |
|---|---|
| **Loading** | Skeleton that matches the final layout, not a spinner |
| **Empty (new user)** | "No briefs yet. Your desk runs at 07:00 tomorrow. [Run now]" |
| **Empty (no desks)** | "You have no desks. [Create your first desk]" |
| **Skipped** | "Quiet today. Nothing in your desk cleared the bar. [See what we found]" |
| **Failed** | "This run failed: [reason]. [Retry] [Edit desk]" |
| **Offline** | "You're offline. Showing your last synced briefs." |
| **Permission denied** | "This desk is private." |
| **Rate limited** | "You've reached today's run limit. [Upgrade]" |
| **Cost cap** | "This desk hit its budget for today. It will resume tomorrow." |

---

## 9. Plans and limits (v1)

| Capability | Free | Pro (waitlist) |
|---|---|---|
| Private desks | 1 | 5 |
| Public desks | 0 | 3 |
| Cadence | Weekly | Daily + custom |
| Items per brief | 5 | 10 |
| Custom sources | No | Yes |
| Push notifications | No | Yes |
| Run now | 1/week | 3/day |
| Archive | 30 days | Unlimited |
| Support | Community | Email |

V1 is free for beta users. The limits exist in code so billing can be switched on without a refactor.

---

## 10. Acceptance criteria (definition of done)

### Auth & onboarding
- [ ] A new user can sign in with Google or email link.
- [ ] A new user can create a desk from a preset in under 90 seconds.
- [ ] The first run starts automatically and shows live progress.
- [ ] The first brief arrives in the inbox and email.
- [ ] If the first run skips, the reason is shown with a fix action.

### Desk management
- [ ] Create, edit, pause, resume, archive, delete.
- [ ] Cadence changes reschedule the next run without a restart.
- [ ] Validation prevents impossible schedules (e.g. every minute).
- [ ] Private desks are invisible to other users, including via direct URL.

### Runs & briefs
- [ ] A manual "Run now" works and is rate-limited.
- [ ] A run that finds nothing produces a skipped row with a reason, not an empty brief.
- [ ] Every brief has a title, dek, 3+ items, sources, and a published timestamp.
- [ ] Every factual claim has a citation; unsupported claims are removed by the audit.
- [ ] Brief rendering is identical in app, email, and public page (within channel constraints).

### Public & subscriptions
- [ ] A public desk has a shareable, SEO-indexable page with a sample brief.
- [ ] A visitor can subscribe with email in two steps (email → confirm).
- [ ] A subscriber can choose email/push per desk.
- [ ] One-click unsubscribe works without login.
- [ ] Public desks require approval before the first brief is published.

### PWA
- [ ] The app is installable on Android, desktop, and iOS (Safari).
- [ ] Push permission is requested only after value is demonstrated.
- [ ] A push notification opens the correct brief.
- [ ] The app shell works offline and shows cached briefs.
- [ ] The app icon and splash screen match the brand.

### Trust & safety
- [ ] Every public desk has an owner, a report link, and a moderation path.
- [ ] Users can export and delete their data.
- [ ] Emails include a physical address and unsubscribe link.
- [ ] AI-generated content is labeled in the UI and email footer.

---

## 11. Metrics

### North star
**Weekly Briefs Read (WBR)** — the number of briefs read at least 50% by unique users in a week.

Why: it captures supply (a brief exists), distribution (it arrived), and value (someone read it). It is not gameable by sending more.

### Funnel

```
Visit → Sign up → Create desk → First brief generated → First brief opened
      → Second week active → Subscribed to another desk → Paid
```

| Stage | Target (first 90 days) |
|---|---|
| Visit → signup | ≥ 8% |
| Signup → desk created | ≥ 60% |
| Desk created → first brief opened | ≥ 75% |
| First brief → D7 return | ≥ 30% |
| D7 → D30 return | ≥ 20% |
| Activated → paid (after launch) | ≥ 4% |

### Quality

| Metric | Target |
|---|---|
| Brief "useful" rate | ≥ 60% |
| Source click-through | ≥ 15% |
| Skip rate | 5–20% (too low suggests padding; too high suggests bad sources) |
| Correction reports | < 1 per 1,000 briefs |
| p95 run duration | < 4 min |
| Cost per brief | < $0.15 |

---

## 12. Open questions

| # | Question | Default |
|---|---|---|
| P1 | Is the inbox global (all desks) or per-desk by default? | Global inbox with desk filters |
| P2 | Can a private desk be shared via a secret link? | Yes, unlisted read-only link (v1.1) |
| P3 | Do public desks show full briefs or teasers to non-subscribers? | Latest brief full, archive requires subscribe |
| P4 | Is "Run now" available on Free? | Once per week |
| P5 | Do we show subscriber counts publicly? | Yes; identities never |
| P6 | Is there a comment layer? | No |
| P7 | Are briefs editable after publish? | Typos yes; facts no — corrections are appended |
