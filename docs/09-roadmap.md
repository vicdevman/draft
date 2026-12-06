# 09 · Roadmap

> **Build in the order that proves the riskiest assumption first. For Draft, the risk is not the tech. It is whether the brief is good enough to change a habit.**

---

## 1. Build philosophy

| Principle | What it means |
|---|---|
| **Vertical slices** | Every phase ends with something a real user can do end-to-end |
| **One risky assumption per phase** | Do not build distribution before retention is proven |
| **Manual before automated** | If a step can be done by hand for 10 users, do it by hand |
| **Instrument from day one** | If you cannot measure it, you cannot decide |
| **No billing until retention** | Paid plans are a distraction before D30 |
| **Design in parallel** | The design guide can land during Phase 0–1 without blocking |

---

## 2. Phase overview

| Phase | Name | Estimate | Ends with |
|---|---|---|---|
| **0** | Foundation | 2–3 days | A runnable app shell with auth, tokens, and Firebase config |
| **1** | Private desk MVP | 5–7 days | Create a desk, get a brief (stubbed or real), read it in the inbox |
| **2** | Real engine | 6–8 days | A scheduled run produces a sourced, audited brief |
| **3** | Delivery | 4–5 days | Email + push + in-app delivery with preferences |
| **4** | Public desks & subscriptions | 5–7 days | Publish a desk, subscribe, read a public brief |
| **5** | Trust, polish, beta | 4–5 days | 50 external users on a stable product |
| **6** | Monetization & creators | 5–7 days | Paid plans, creator analytics, payouts later |
| **7** | Expansion | 8–12 days | WhatsApp, teams, search, audio |

**Total to public beta:** ~5–7 focused weeks for one experienced full-stack developer, with design and content support.

> These are engineering estimates, not calendar promises. Add 30–40% for unknowns, provider approvals, and email warm-up.

---

## 3. Phase 0 — Foundation

**Goal:** a clean, runnable skeleton that looks like the product and can accept real data.

### Deliverables

- [x] Next.js 16 app with TypeScript, Tailwind 4, shadcn/ui
- [x] Provisional token system and typography
- [x] Marketing landing, app shell, public desk, brief reader (demo data)
- [x] Firebase project config (auth, Firestore, storage, FCM)
- [x] Firestore rules and indexes drafted
- [x] Shared Zod contracts for Desk, Brief, Run, Subscription
- [x] Engine skeleton with `/health` and pipeline contract
- [x] Docs: product thesis, market, PRD, architecture, data model, workflow, delivery, design, roadmap, security, business, open questions
- [ ] Auth (Google + email link) wired
- [ ] Session cookie + server-side guard
- [ ] Firestore emulator + seed script
- [ ] CI: typecheck, lint, build

**Done when:** a signed-in user can hit `/inbox` and see an empty state; the app builds and deploys to staging; the engine health check returns `ok`.

---

## 4. Phase 1 — Private desk MVP

**Goal:** prove the core loop with the simplest possible engine.

### Scope

| Area | Deliverable |
|---|---|
| Onboarding | Topic picker, intent, cadence, first run |
| Desk CRUD | Create, edit, pause, archive, delete |
| Desk studio | Schedule, topics, sources, voice, standards |
| Run | Manual "Run now" + a **stub pipeline** that produces a template brief from 3 real sources |
| Inbox | List, unread, open, save |
| Brief reader | Full layout, sources, feedback |
| Settings | Profile, timezone, channels |
| Analytics | `desk_created`, `brief_viewed`, `feedback_given` |

### Why a stub pipeline

The goal is to validate the **shape** (desk → run → brief → inbox → feedback) without waiting for the full research pipeline. The stub can use 3 curated RSS feeds and a single LLM call with a simple prompt. It will be replaced in Phase 2.

### Done when

- A new user creates a desk and reads a brief in under 3 minutes.
- A desk can be edited and paused.
- The inbox updates in realtime.
- The stub run can be triggered manually and is idempotent.
- 10 internal users have used it for a week.

### What to measure

- Time to first brief.
- % of users who open the first brief.
- % who create a second desk.
- Qualitative: "Would you be disappointed if this disappeared?"

---

## 5. Phase 2 — The real engine

**Goal:** a brief worth trusting.

### Scope

| Stage | Deliverable |
|---|---|
| Scout | Search + RSS + watched pages, per-topic queries |
| Normalize | Canonical URLs, dedupe, recency |
| Rank | Cheap model scoring + heuristics + diversity |
| Gates | Skip reasons with a human-readable explanation |
| Harvest | Reader API, evidence pack, min domains |
| Synthesize | Strong model, structured JSON, citations |
| Audit | Fresh-context claim check, repair loop, cut unsupported |
| Compose | Citations, sources, reading time, OG image |
| Schedule | Cloud Scheduler + Cloud Tasks + `nextRunAt` |
| Cost | Per-run caps, usage metering, source cache |
| Observability | Run steps, durations, tokens, cost, Sentry |

### Done when

- Three consecutive scheduled runs produce briefs a user would sign their name to.
- At least one run skips with a clear reason (prove the gate works).
- p95 run time < 4 minutes.
- Cost per brief < $0.15.
- A failed run resumes from a checkpoint or fails cleanly.
- The run inspector shows every stage.

### What to measure

- Brief "useful" rate.
- Source click-through.
- Skip rate.
- Cost and latency.
- Hallucination reports (target: zero).

---

## 6. Phase 3 — Delivery

**Goal:** the brief arrives without the user opening the app.

### Scope

| Channel | Deliverable |
|---|---|
| In-app | Notification center, unread badge, mark read |
| Email | Resend + React Email, digest, unsubscribe, preferences |
| Push | FCM tokens, permission flow, service worker, click handling |
| PWA | Manifest, icons, offline shell, install prompt, app badge |
| Preferences | Global + per-desk, quiet hours, digest mode |
| Deliverability | SPF/DKIM/DMARC, warm-up, bounce/complaint webhooks |
| Analytics | Delivery, open/click, unsubscribe |

### Done when

- A daily digest lands in Gmail and Apple Mail with a > 9/10 mail-tester score.
- Push opens the correct brief on Android and desktop.
- iOS install + push flow is documented and tested.
- Unsubscribe works in one click.
- Quiet hours and per-desk preferences are respected.
- The app is installable and works offline.

---

## 7. Phase 4 — Public desks & subscriptions

**Goal:** turn a private assistant into a publication.

### Scope

| Area | Deliverable |
|---|---|
| Public desk page | `/d/[slug]`, ISR, sample brief, curator card, subscribe |
| Public brief page | `/b/[id]`, SEO, OG image, share |
| Discovery | `/discover`, categories, featured, trending |
| Subscriptions | One-click subscribe, email magic link, preferences |
| Fan-out | Inbox + delivery docs in chunks, subscriber counts |
| Review | Public briefs land `in_review`; approve/edit/publish |
| Curator analytics | Subscribers, open rate, top briefs |
| Moderation | Report, admin review, quality checklist |
| SEO | Sitemap, structured data, canonical URLs, meta |

### Done when

- A visitor can read a public brief and subscribe in two steps.
- A curator can approve a brief and 100 subscribers receive it.
- The public page is indexed and shareable with a correct OG card.
- A report can be filed and resolved by an admin.
- Subscriber identities are never exposed to the curator.

---

## 8. Phase 5 — Trust, polish, beta

**Goal:** 50 external users, stable, measurable.

### Scope

- Onboarding refinement based on the first 100 sessions.
- Empty/skipped/failed states polished.
- Email templates and public pages match the final design guide.
- Error handling, retries, loading states.
- Accessibility pass (axe, keyboard, screen reader).
- Data export and delete.
- Legal pages: privacy, terms, AI disclosure, content policy.
- Admin: desk review, run inspector, kill switches.
- Sentry, uptime monitoring, cost alerts.
- Support: a shared inbox + a help page.
- Invite 50 users in 3 verticals; weekly feedback calls.

### Done when

- 50 users onboarded; ≥ 30 create a desk; ≥ 20 read a first brief.
- D7 ≥ 30% of activated users.
- No P0 bugs for a week.
- Cost per brief and per user are within budget.
- A public incident/postmortem process exists.

---

## 9. Phase 6 — Monetization & creators

**Goal:** make the business real.

### Scope

- Stripe (or Paddle) subscriptions and entitlements.
- Free/Pro limits enforced server-side.
- Creator plan: public desks, analytics, approval workflow.
- Paid subscriptions to desks (Stripe Connect or a simpler setup).
- Payouts and tax handling (start with a provider that handles it).
- Creator onboarding: desk-in-a-box, sample copy, launch checklist.
- Referral loop.
- Usage dashboard and cost controls per plan.
- Billing emails and receipts.

### Done when

- A user can upgrade, downgrade, and cancel without support.
- A creator can charge for a desk and get paid.
- The platform takes a transparent cut.
- Gross margin > 75% at p50 usage.

---

## 10. Phase 7 — Expansion

**Goal:** distribution and depth.

| Initiative | Why | Estimate |
|---|---|---|
| WhatsApp delivery | Default channel in key markets | 5–7 days |
| Telegram / Slack | Tech communities, teams | 3–5 days |
| Full-text search | Find anything you've read | 3–4 days |
| Audio briefs | Commute consumption | 5–7 days |
| Team desks | Shared intelligence, admin | 7–10 days |
| Custom domains | Creator branding | 3–4 days |
| Mobile apps | Push reliability, share sheet | 6–8 weeks |
| API | Third-party integrations | 5–7 days |
| Multi-language | Market expansion | 2–3 weeks |

Do not start these until retention and paid conversion are proven.

---

## 11. Critical path

```
Phase 0 ──▶ Phase 1 ──▶ Phase 2 ──▶ Phase 3 ──▶ Phase 5 ──▶ Phase 6
                │                         ▲
                └── Phase 4 ──────────────┘
                     (can start after 3)
```

- **Phase 2 is the long pole.** Start provider benchmarking in Phase 0.
- **Phase 3 can overlap with Phase 2** once the brief JSON is stable.
- **Phase 4 depends on Phase 3** for fan-out and delivery.
- **Design** should run in parallel with Phase 0–2; the token contract protects it.
- **Content/curation** (sources, prompts, sample desks) should start in Phase 1, not after code.

---

## 12. First Monday

If we started tomorrow, in order:

1. Create the Firebase project (Blaze), enable Auth, Firestore, Storage, FCM.
2. Wire Google + email-link auth and the session cookie.
3. Define the shared Zod contracts and Firestore converters.
4. Seed the emulator with 3 desks and 3 briefs.
5. Replace demo data with Firestore reads in the inbox and desk list.
6. Set up Sentry and PostHog.
7. Deploy the shell to staging.
8. Start the provider benchmark: 3 search APIs × 10 queries, 3 readers × 10 URLs, 2 models × 5 briefs. Score on quality, latency, cost.

The benchmark is not optional. The engine's quality ceiling is set by the sources and the reader, not by the prompt.

---

## 13. Team assumptions

| Role | Needed | When |
|---|---|---|
| Full-stack engineer | 1 (you) | Now |
| Designer | 0.5 | Phase 0–1 |
| Content/curation lead | 0.5 | Phase 1–4 |
| Growth/community | 0.5 | Phase 4+ |
| Backend/ML engineer | 0.5 | Phase 2 |
| Support | 0.25 | Phase 5+ |

One person can build the beta. Two makes it good. Three makes it fast.

---

## 14. Risks to the timeline

| Risk | Impact | Mitigation |
|---|---|---|
| Provider quality is poor | Engine rewrite | Benchmark in Phase 0; abstract providers behind interfaces |
| Email warm-up takes 2–3 weeks | Delivery delay | Start the domain and warm-up in Phase 1 |
| Design guide arrives late | Rework | Token contract; avoid hardcoded styles |
| Firebase cold starts | Slow first brief | Min 1 Cloud Run instance in staging/prod |
| Public desk abuse | Trust damage | Invite-only, review, report flow |
| Scope creep | Slip | Non-goals list; one risky assumption per phase |
| Cost overruns | Margin | Per-run caps, source cache, usage alerts |
| Hallucination | Trust damage | Audit gate, citations, skip, corrections |

---

## 15. Phase gates (go / no-go)

Do not advance a phase just because it is built. Advance when the gate passes.

| Gate | Criteria |
|---|---|
| **0 → 1** | App deploys; auth works; rules pass emulator tests |
| **1 → 2** | 10 users create a desk and read a brief; time-to-first-brief < 3 min |
| **2 → 3** | 3 consecutive sourced briefs; useful rate > 50%; zero hallucinations |
| **3 → 4** | Email deliverability > 9/10; push works; unsubscribe works |
| **4 → 5** | A public desk reaches 50 subscribers; a curator approves a brief |
| **5 → 6** | D7 ≥ 30%; 50 beta users; cost within budget |
| **6 → 7** | Paid conversion ≥ 3%; gross margin > 75% |

If a gate fails twice, stop and fix the product, not the roadmap.

---

## Open questions

| # | Question | Default |
|---|---|---|
| R1 | Is there a hard launch date? | No; gate-driven |
| R2 | Is design in-house or the guide? | Guide + implementation |
| R3 | Do we hire a content lead before Phase 2? | Yes, 0.5 FTE |
| R4 | Is Stripe available in the launch market? | Check; Paddle as fallback |
| R5 | Do we launch with 3 verticals or 1? | 1 primary + 2 sample desks |
