# Draft — Documentation

> **A desk that reads the internet for you, on schedule.**
> Private by default. Publishable when it's good. Subscribable when it matters.

| | |
|---|---|
| **Status** | Plan phase — Rev 0 |
| **Updated** | 17 November 2026 |
| **Product** | Draft (`draft`) |
| **Core objects** | Desk · Brief · Run · Subscription · Delivery |
| **Backend** | Firebase (Auth, Firestore, Storage, FCM) |
| **Engine** | TypeScript pipeline on Cloud Run |
| **Web** | Next.js 16 App Router + Tailwind 4 + shadcn/ui |

---

## The one-page version

1. **The unit is a standing question, not a feed.** A *desk* is a persistent intent — "tell me what changed in African fintech this week" — that an agent researches on a schedule.
2. **A desk files a *brief*, not a dump.** Every brief leads with what changed, why it matters, and what to do about it. Every factual claim links to a source.
3. **Desks are private by default.** A private desk is a personal research assistant. Flip it public and it becomes a publication anyone can subscribe to.
4. **Generation is once; delivery is many.** One public desk can serve thousands of subscribers from a single run. That is the economic engine of the product.
5. **Trust is the feature.** The writer model never has web access; it only sees an evidence pack assembled by earlier stages. A separate audit pass cuts unsupported claims. If nothing clears the bar, the desk says so instead of writing filler.
6. **Humans keep the taste.** Public desks are *AI-researched, human-curated*. The owner can approve before publish, edit the framing, and set the standards.
7. **Delivery meets people where they are.** In-app inbox first, email second, web push third, WhatsApp later. One digest by default — not one ping per desk.
8. **Private desks drive retention; public desks drive growth.** Build the private loop first, then the subscription loop.
9. **The moat is not the model.** It is curator reputation, the subscriber graph, feedback data, delivery reliability, and taste.
10. **Start narrow.** High-intent professional niches first (AI/dev tooling, climate, biotech, African tech/fintech), then expand to personal interests.

---

## Read in this order

### If you are deciding what to build
| # | Document | Answers |
|---|---|---|
| 01 | [Product thesis](./01-product-thesis.md) | What is it, why now, why this shape, what it is not |
| 02 | [Market & opportunity](./02-market-and-opportunity.md) | Who else is here, where the gap is, who pays, what could kill us |
| 03 | [PRD](./03-prd.md) | Exactly what v1 does, screen by screen, with acceptance criteria |
| 11 | [Business & GTM](./11-business-and-gtm.md) | Pricing, unit economics, launch plan, metrics |
| 12 | [Open questions](./12-open-questions.md) | Decisions needed, defaults if unanswered |

### If you are building it
| # | Document | Answers |
|---|---|---|
| 04 | [Architecture](./04-architecture.md) | System diagram, Firebase, Cloud Run, flows, failure handling |
| 05 | [Data model](./05-data-model.md) | Every collection, field, index, and rule |
| 06 | [Agent workflow](./06-agent-workflow.md) | The eleven-stage pipeline, prompts, gates, costs |
| 07 | [Delivery & PWA](./07-delivery-and-pwa.md) | Inbox, email, push, WhatsApp, preferences, deliverability |
| 10 | [Security, privacy & legal](./10-security-privacy-legal.md) | Threat model, prompt injection, copyright, compliance |

### If you are designing it
| # | Document | Answers |
|---|---|---|
| 08 | [Design system](./08-design-system.md) | Principles, token contract, components, voice, accessibility |
| 03 | [PRD](./03-prd.md) | Every screen and state to design |

### If you are planning the work
| # | Document | Answers |
|---|---|---|
| 09 | [Roadmap](./09-roadmap.md) | Phases, deliverables, estimates, critical path |

---

## The product in one diagram

```
                         ┌──────────────────────────────┐
                         │            DESK              │
                         │  a standing question + rules │
                         │  private  ──or──  public     │
                         └──────────────┬───────────────┘
                                        │ runs on a schedule
                                        ▼
        ┌───────────────────────────────────────────────────────────┐
        │                       THE ENGINE                          │
        │                                                           │
        │  trigger → scout → dedupe → rank → read → synthesize      │
        │           → verify → compose → publish → deliver → learn  │
        │                                                           │
        │  gates: skip if nothing clears the bar                    │
        └───────────────────────────────┬───────────────────────────┘
                                        │ one brief
                ┌───────────────────────┼───────────────────────┐
                ▼                       ▼                       ▼
        ┌──────────────┐        ┌──────────────┐        ┌──────────────┐
        │  IN-APP      │        │    EMAIL     │        │  WEB PUSH    │
        │  inbox       │        │  digest      │        │  PWA         │
        └──────────────┘        └──────────────┘        └──────────────┘
                │                       │                       │
                └───────────────────────┼───────────────────────┘
                                        ▼
                              ┌──────────────────┐
                              │   SUBSCRIBERS    │
                              │  follow a desk   │
                              └──────────────────┘
```

---

## Glossary

Use these words consistently. They are product nouns, not implementation details.

| Term | Meaning |
|---|---|
| **Desk** | A persistent research intent owned by a user. Has topics, sources, cadence, standards, and a visibility setting. |
| **Private desk** | Visible only to its owner. A personal assistant. |
| **Public desk** | Discoverable and subscribable. Has a public page, an owner/curator, and an audience. |
| **Brief** | One edition filed by a desk after a run. The atomic unit subscribers read. |
| **Run** | One execution of a desk, successful or skipped. A run can produce zero briefs. |
| **Evidence pack** | The numbered set of fetched sources a run writes from. The only world of fact the writer sees. |
| **Ledger** | The memory of what a desk has already covered, used to prevent repeats. |
| **Subscription** | A user following a public desk, with per-channel preferences. |
| **Delivery** | One brief × one subscriber × one channel. Tracks sent/opened/clicked. |
| **Curator** | The human owner of a public desk. Sets taste, approves, edits. |
| **Signal** | A candidate story that clears the desk's relevance and quality bar. |

---

## Writing conventions for these docs

- **Decisions are marked.** `[DECIDED]` means build against it. `[DEFAULT]` means we proceed this way unless someone objects. `[OPEN]` means it needs an answer.
- **Estimates are honest.** Days are focused working days for one experienced full-stack developer, not calendar time.
- **Diagrams are ASCII.** They should survive copy-paste into a terminal, an issue, or a PR.
- **No invented market statistics.** Where a number is an assumption, it says so.
- **Every doc ends with open questions** relevant to its scope. The consolidated list lives in [12-open-questions.md](./12-open-questions.md).

---

## Current repo state

| Area | State |
|---|---|
| Next.js app | Next 16 App Router, TypeScript, Tailwind 4, shadcn/ui. Screens: landing, inbox, my desks, desk studio, desk builder, discover, saved, settings, notifications, public desk, brief reader, offline. |
| Design tokens | Provisional — warm paper + vermilion, wired through CSS variables in `app/globals.css`. Swappable when the design guide lands. |
| Demo data | `lib/types.ts` and `lib/demo-data.ts`: 6 desks, 3 sample briefs, run history and delivery state. Every screen reads from this; no network calls. |
| PWA | Manifest, service worker, offline route, and a registration component. Icons in `public/icons/`. |
| Firebase config | `firebase.json`, Firestore rules and indexes, Storage rules. No live project yet. |
| Engine | `worker/` — Cloud Run skeleton with a Dockerfile, typed pipeline contract, and a stubbed run. No live run. |
| Auth / Firestore data | Not wired yet — demo data only. |
| Billing | Out of scope for v1. |

> **The rule for this phase:** every screen and document should make the next build decision cheaper. If it doesn't, cut it.
