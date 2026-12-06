# 12 · Open Questions & Decisions

> **Everything here has a default. If no one answers, we proceed with the default and record the date. Silence is a decision.**

---

## 1. How to use this document

| Status | Meaning |
|---|---|
| `[OPEN]` | Needs an answer before the dependent phase |
| `[DEFAULT]` | We will proceed this way on the stated date unless overruled |
| `[DECIDED]` | Settled; changing it requires a new entry |
| `[DEFERRED]` | Deliberately postponed; not blocking |

When a decision is made, move it to the decision log (§4) with the date, owner, and rationale.

---

## 2. Decisions that block the build

| # | Question | Options | Recommendation | Impact | Needed by |
|---|---|---|---|---|---|
| **D1** | Launch vertical | AI/dev tooling · African fintech · climate · biotech · general | **African fintech + AI dev tooling** in parallel | Sources, prompts, creators, landing copy | Phase 1 |
| **D2** | Web hosting | Vercel · Firebase App Hosting · Cloud Run | **Vercel** for DX; revisit if consolidating | Deploy pipeline, env vars | Phase 0 |
| **D3** | LLM provider | OpenRouter · OpenAI · Anthropic · mixed | **OpenRouter** for model choice; direct provider if latency/cost demands | Cost, quality, contracts | Phase 1 |
| **D4** | Search provider | Exa · Tavily · Brave · Serper · Jina | Benchmark 3 in Phase 0; **Exa or Tavily** default | Quality, cost, rate limits | Phase 2 |
| **D5** | Reader provider | Jina · Firecrawl · direct + Readability | **Jina Reader** with direct fallback | Quality, cost, SSRF | Phase 2 |
| **D6** | Email provider | Resend · Loops · Postmark · SendGrid | **Resend** | Deliverability, DX, cost | Phase 3 |
| **D7** | Design guide | Provided by founder · commission · use provisional | **Founder provides**; provisional tokens bridge | Visual identity, rework | Phase 1 |
| **D8** | Auth methods | Google · email link · both · Apple | **Google + email link**; Apple later | Onboarding friction | Phase 0 |
| **D9** | Public desk approval | Always review · auto-publish · hybrid | **Always review for first month**, then opt-in | Trust, curator effort | Phase 4 |
| **D10** | Billing | Stripe · Paddle · Lemon Squeezy | **Stripe** if available in the entity's jurisdiction; Paddle otherwise | Payments, tax | Phase 6 |

---

## 3. Full question list

### Product

| # | Question | Default | Status |
|---|---|---|---|
| P1 | Is the product name "Draft" final? | Working name; trademark/domain check before launch | `[OPEN]` |
| P2 | Is the inbox global or per-desk? | Global with desk filters | `[DEFAULT]` |
| P3 | Default cadence | Weekly during beta, daily for Pro | `[DEFAULT]` |
| P4 | Default brief length | 6 items | `[DEFAULT]` |
| P5 | Can private desks be shared via secret link? | Yes, phase 1.1 | `[DEFERRED]` |
| P6 | Do public desks show full latest brief or teaser? | Full latest; archive requires subscribe | `[DEFAULT]` |
| P7 | Are subscriber counts public? | Yes; identities never | `[DEFAULT]` |
| P8 | Is there a comment layer? | No | `[DECIDED]` |
| P9 | Can briefs be edited after publish? | Typos yes; facts appended as corrections | `[DEFAULT]` |
| P10 | Is there an audio brief? | Phase 7 | `[DEFERRED]` |
| P11 | Is there a mobile app? | PWA only for v1 | `[DECIDED]` |
| P12 | Language support | English only for v1 | `[DECIDED]` |
| P13 | Do we support hourly desks? | No; daily/weekly in v1 | `[DEFAULT]` |
| P14 | Do we show candidate scores to users? | Run inspector only | `[DEFAULT]` |
| P15 | What happens when a desk skips? | Quiet row in inbox, no email/push | `[DECIDED]` |
| P16 | Can a user have multiple emails? | No | `[DEFAULT]` |
| P17 | Do we support team desks? | Phase 7 | `[DEFERRED]` |
| P18 | Is there a free trial for Pro? | 14 days after paid launch | `[DEFAULT]` |
| P19 | Do we allow anonymous reading of public briefs? | Yes | `[DECIDED]` |
| P20 | Do we show the model name on briefs? | Run inspector, not the brief | `[DEFAULT]` |

### Market & business

| # | Question | Default | Status |
|---|---|---|---|
| M1 | Beachhead vertical | African fintech + AI dev tooling | `[OPEN]` |
| M2 | Pro price | $9/mo, test $12 | `[DEFAULT]` |
| M3 | Creator price | $19/mo | `[DEFAULT]` |
| M4 | Free tier limits | 1 desk, weekly, 5 items | `[DEFAULT]` |
| M5 | Creator model: SaaS or take rate? | SaaS first; take rate later | `[DEFAULT]` |
| M6 | Paid desk minimum | $9/mo | `[DEFAULT]` |
| M7 | Annual discount | 2 months free | `[DEFAULT]` |
| M8 | Do we raise money? | Bootstrap to beta, decide after retention | `[DEFERRED]` |
| M9 | Launch region | English-first global, Africa-first content | `[DEFAULT]` |
| M10 | Do we pay creators? | Stipend for first 20 | `[DEFAULT]` |
| M11 | Do we integrate with Substack/Beehiiv? | Yes, export briefs | `[DEFAULT]` |
| M12 | Do we offer a team plan at launch? | No | `[DECIDED]` |
| M13 | Do we sell data or insights? | No | `[DECIDED]` |
| M14 | Do we run ads? | No ads in briefs | `[DECIDED]` |
| M15 | What is the 3-year revenue target? | $10–20M ARR | `[DEFAULT]` |

### Engineering

| # | Question | Default | Status |
|---|---|---|---|
| E1 | Monorepo or single package? | Single package; extract at 3 deployables | `[DEFAULT]` |
| E2 | Cloud Run region | Co-locate with Firestore; `europe-west1` or `us-central1` | `[OPEN]` |
| E3 | Firestore region | Same as Cloud Run | `[OPEN]` |
| E4 | Next.js hosting | Vercel | `[DEFAULT]` |
| E5 | Service worker framework | Serwist | `[DEFAULT]` |
| E6 | Analytics | PostHog + Firebase Analytics | `[DEFAULT]` |
| E7 | Error tracking | Sentry | `[DEFAULT]` |
| E8 | Search UI | None in v1; curated categories | `[DEFAULT]` |
| E9 | Vector search | Phase 2; Firestore vector search | `[DEFERRED]` |
| E10 | Rate limiting | Firestore token bucket; Upstash at scale | `[DEFAULT]` |
| E11 | Backups | Daily Firestore export, 30-day retention | `[DECIDED]` |
| E12 | CI/CD | GitHub Actions | `[DEFAULT]` |
| E13 | Testing | Vitest for units, Playwright for e2e, emulator for rules | `[DEFAULT]` |
| E14 | Prompt versioning | Git + `promptVersion` on runs | `[DECIDED]` |
| E15 | Do we use Cloud Functions at all? | No for v1; Cloud Run handles scheduling and jobs | `[DEFAULT]` |
| E16 | Do we need Redis? | No until 10k users | `[DEFAULT]` |
| E17 | Do we need a VPS? | No | `[DECIDED]` |
| E18 | Do we need a vector DB? | No for v1 | `[DECIDED]` |

### Design

| # | Question | Default | Status |
|---|---|---|---|
| S1 | Serif or all-sans? | Serif for brief titles | `[OPEN]` |
| S2 | Light-first or dark-first? | Light-first | `[DEFAULT]` |
| S3 | Accent color | Vermilion | `[OPEN]` |
| S4 | Dark mode at launch? | Yes, token swap | `[DEFAULT]` |
| S5 | Brand wordmark | Lowercase `draft` | `[OPEN]` |
| S6 | Illustration style | None; typography and data | `[DEFAULT]` |
| S7 | Icon set | Lucide | `[DECIDED]` |
| S8 | Marketing site and app share tokens? | Yes | `[DECIDED]` |

### Delivery

| # | Question | Default | Status |
|---|---|---|---|
| N1 | Email default on? | Yes | `[DECIDED]` |
| N2 | Push default on? | No; ask after first brief | `[DECIDED]` |
| N3 | Digest time | 07:00 local | `[DEFAULT]` |
| N4 | Open tracking pixel | No for v1 | `[DEFAULT]` |
| N5 | WhatsApp provider | Meta Cloud API via BSP | `[OPEN]` |
| N6 | WhatsApp at launch? | No; phase 2 | `[DECIDED]` |
| N7 | Quiet hours | 21:00–07:00 | `[DEFAULT]` |
| N8 | One digest vs per-desk | One digest default | `[DECIDED]` |
| N9 | Pause instead of unsubscribe? | Offer 30-day pause first | `[DEFAULT]` |
| N10 | iOS push at launch? | Document the install flow; do not block | `[DEFAULT]` |

### Security, privacy, legal

| # | Question | Default | Status |
|---|---|---|---|
| L1 | Legal entity jurisdiction | Decide before paid launch | `[OPEN]` |
| L2 | DPO required? | No at launch | `[DEFAULT]` |
| L3 | DPAs with creators? | Yes for paid creators | `[DEFAULT]` |
| L4 | Store full article text? | No; excerpts 90 days | `[DECIDED]` |
| L5 | Zero-retention LLM endpoint? | Yes if available | `[DEFAULT]` |
| L6 | Publisher opt-out page? | Yes | `[DECIDED]` |
| L7 | Trademark search for "Draft"? | Before public launch | `[OPEN]` |
| L8 | AI Act assessment? | Document limited-risk transparency | `[DEFAULT]` |
| L9 | Age limit | 16+ | `[DECIDED]` |
| L10 | Data retention for deleted users | 30-day grace, then hard delete | `[DECIDED]` |

---

## 4. Decision log

| Date | ID | Decision | Owner | Rationale |
|---|---|---|---|---|
| 2026-11-17 | — | Start with a docs-first plan and a runnable Next.js shell | Founder | Align before building |
| 2026-11-17 | ADR-1 | Firebase for auth, DB, push | Founder | Explicit requirement |
| 2026-11-17 | ADR-3 | Cloud Run for the engine | Architecture | Long jobs, retries, portability |
| 2026-11-17 | ADR-6 | ISR for public pages, client SDK for inbox | Architecture | Firestore cost and speed |
| 2026-11-17 | ADR-7 | No billing in v1 | Product | Validate retention first |
| 2026-11-17 | P15 | Skipped runs are quiet, no email/push | Product | Honesty without noise |
| 2026-11-17 | N2 | Push is opt-in after the first brief | Growth | Permission fragility |
| 2026-11-17 | M5 | Creator model is SaaS first | Business | Micropayment economics |

---

## 5. Assumptions to validate

These are beliefs, not facts. Each has a test and a date.

| # | Assumption | Test | Kill / change if |
|---|---|---|---|
| A1 | People will open a scheduled brief more than a feed | D7 open rate | < 35% |
| A2 | Trust requires citations, not just good writing | Feedback on cited vs uncited prototypes | Citations do not change trust |
| A3 | A 3-minute first brief is fast enough | Time-to-first-brief + drop-off | > 30% abandon before first brief |
| A4 | Weekly is the right default | A/B weekly vs daily | Daily retains better |
| A5 | Creators will publish with AI research | 20 creator cohort | < 10 activate in 30 days |
| A6 | Public desks can acquire subscribers | 50 subscribers in 60 days | < 10% reach it |
| A7 | $9 is acceptable | Price test | Conversion < 2% |
| A8 | Email is the primary channel | Channel mix | Push/in-app dominates |
| A9 | Cost per brief can stay < $0.10 | Production telemetry | > $0.20 at p50 |
| A10 | One digest beats per-desk email | A/B | Per-desk has higher read rate |

---

## 6. The five questions I would answer first

If you only answer five, answer these:

1. **Which vertical do we launch in?** Everything downstream — sources, prompts, creators, copy — depends on it.
2. **Is the design guide coming, and when?** It determines whether we build the real UI now or keep the shell provisional.
3. **Is the product name final?** Domain, trademark, app icons, email domain, and OG branding all depend on it.
4. **What is the first paid plan and price?** It sets the limits, the cost model, and the onboarding promise.
5. **Who are the first 10 creators or design partners?** Supply and feedback are the bottleneck, not code.

---

## 7. What I would do without answers

- Build the **private desk** loop first.
- Use **African fintech + AI dev tooling** as the sample verticals.
- Use **Vercel + Firebase + Cloud Run + Resend**.
- Use the **provisional token system** and keep components token-driven.
- Keep **billing off** until retention is measured.
- Default to **weekly cadence**, **6 items**, **one digest at 07:00**.
- Ship a **review-before-publish** public desk flow.
- Write every doc and screen so a decision can replace a default without a rewrite.

> The goal of the plan phase is not to eliminate uncertainty. It is to make each uncertainty cheap to resolve.
