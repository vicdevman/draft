# Draft

> **The internet, on your desk.**
> A standing question, researched on a schedule, filed as a brief you can finish.

Draft is a personal research desk. You define a question — *"What changed in African fintech this week that a founder should know about?"* — set a cadence, and an agent reads the web on schedule. It files a short, cited brief. Keep the desk private, or publish it and let people subscribe.

This repository is the **plan phase**: a complete product, market, and technical plan, plus a high-fidelity Next.js shell that exercises every core screen against sample data.

---

## The shape of the product

| Object | What it is |
|---|---|
| **Desk** | A standing question with standards, sources, and a cadence. Private or public. |
| **Brief** | One issue filed after a run. What changed, why it matters, what to watch, sources. |
| **Run** | One execution, successful or skipped. A run can produce zero briefs. |
| **Subscription** | A reader following a public desk. Email by default, push opt-in. |
| **Delivery** | One brief × one subscriber × one channel, tracked. |

Three beliefs drive the design:

1. **A desk is not a feed.** A feed optimizes for time spent; a desk optimizes for closure. The brief ends.
2. **Retrieval and writing are separate.** The writer model has no web access. It only sees a numbered evidence pack. A fresh-context audit cuts unsupported claims.
3. **Skipping is a feature.** If nothing clears the bar, the desk files a quiet run with a reason. Silence with a reason reads as a working system.

---

## What is in the repo

```
draft/
├─ app/
│  ├─ (marketing)/          landing, public desk /d/[slug], public brief /b/[id]
│  ├─ (app)/                inbox, desks, desk studio, new desk, discover,
│  │                        saved, settings, notifications
│  ├─ offline/              PWA offline fallback
│  ├─ manifest.ts           installable web app manifest
│  └─ layout.tsx            fonts, metadata, theme
├─ components/
│  ├─ app/                  shell, headers, status, settings, notifications
│  ├─ brief/                brief card, reader, actions, feedback
│  ├─ desk/                 desk card, studio controls, builder, discover
│  ├─ site/                 logo, marketing header/footer
│  └─ ui/                   shadcn primitives (Radix, Tailwind 4)
├─ lib/
│  ├─ types.ts              shared product types
│  └─ demo-data.ts          sample desks, briefs, runs — clearly labelled
├─ docs/                    01–12: thesis, market, PRD, architecture, data model,
│                           workflow, delivery, design, roadmap, legal, GTM
├─ firebase/                Firestore rules, indexes, Storage rules
├─ worker/                  Cloud Run engine skeleton (node:http, no deps)
├─ public/                  icons, service worker, static assets
├─ .env.example
└─ firebase.json
```

### Routes

| Route | Purpose |
|---|---|
| `/` | Marketing landing with a sample brief |
| `/discover` | Public desk directory |
| `/d/[slug]` | Public desk page + archive |
| `/b/[id]` | Brief reader (public, full source list) |
| `/inbox` | Daily digest, briefs, quiet runs |
| `/desks` | All owned desks, grouped by state |
| `/desks/[id]` | Desk studio: question, schedule, runs, standards, audience |
| `/desks/new` | Three-step desk builder with live preview |
| `/saved` | Saved briefs and highlights |
| `/settings` | Profile, delivery, desk defaults, data |
| `/notifications` | Notification center |

---

## Run it locally

Requires Node 20+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Useful scripts:

```bash
npm run dev        # Next dev server
npm run build      # production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

> **Windows note:** if `npm` is blocked by PowerShell execution policy, use `npm.cmd run dev`.

The current app runs entirely on fixtures in `lib/demo-data.ts`. Every sample screen is labelled **Sample**. No auth, Firestore reads, or engine calls happen yet.

---

## Environment

Copy the example file and fill in a Firebase web app config:

```bash
cp .env.example .env.local
```

The public Firebase keys are safe to expose; **never** put an Admin service account, model key, search key, or email key in `NEXT_PUBLIC_*`.

| Variable | Used by | Notes |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_*` | Browser | Firebase web app config |
| `NEXT_PUBLIC_SITE_URL` | Metadata | Canonical URL |
| `FIREBASE_ADMIN_*` | Next server / worker | Service account or ADC |
| `ENGINE_BASE_URL` | Next server | Cloud Run engine URL |
| `ENGINE_SHARED_SECRET` | Worker | Local/dev internal auth only |
| `OPENROUTER_API_KEY` | Worker | Model routing |
| `SEARCH_API_KEY` | Worker | Scout provider |
| `READER_API_KEY` | Worker | Harvest provider |
| `RESEND_API_KEY` | Worker | Email delivery |
| `FCM_*` | Worker | Push if not using Admin SDK |

---

## Firebase setup

The rules and indexes are drafted but **not deployed**. When you create the project:

```bash
npm install -g firebase-tools
firebase login
firebase use --add          # select or create the project
firebase emulators:start    # auth, firestore, storage, ui
firebase deploy --only firestore:rules,firestore:indexes,storage
```

`firebase.json` points at `firebase/firestore.rules`, `firebase/firestore.indexes.json`, and `firebase/storage.rules`. The access model and every index are explained in [`docs/05-data-model.md`](./docs/05-data-model.md).

**Region:** co-locate Firestore and Cloud Run (`europe-west1` or `us-central1`) before writing data. It is painful to move later.

---

## The engine

Generation does **not** belong in a Next.js request. The skeleton in `worker/` is a single Cloud Run service with four internal endpoints:

```
GET  /health
POST /internal/tick      Cloud Scheduler, every 5 minutes
POST /internal/run       Cloud Tasks, one task per desk
POST /internal/fanout    chunked subscriber fan-out
POST /internal/deliver   email / push delivery
```

It has no runtime dependencies yet and returns a `skeleton` contract rather than pretending to write a brief. See [`worker/README.md`](./worker/README.md) and [`docs/06-agent-workflow.md`](./docs/06-agent-workflow.md).

**Do you still need to deploy an agent?** Yes — but not on a VPS. Cloud Run gives long requests, scale-to-zero, retries, and container portability. Firebase Functions' shorter limits and awkward long-run debugging are a poor fit.

---

## Documentation

Start with [`docs/README.md`](./docs/README.md) — one page, then the chapter you need.

| # | Document | Answers |
|---|---|---|
| 01 | [Product thesis](./docs/01-product-thesis.md) | What it is, why now, why this shape |
| 02 | [Market & opportunity](./docs/02-market-and-opportunity.md) | Landscape, personas, sizing, risks |
| 03 | [PRD](./docs/03-prd.md) | v1 scope, flows, screens, acceptance criteria |
| 04 | [Architecture](./docs/04-architecture.md) | Firebase + Cloud Run, flows, ADRs |
| 05 | [Data model](./docs/05-data-model.md) | Collections, fields, rules, indexes |
| 06 | [Agent workflow](./docs/06-agent-workflow.md) | Eleven-stage pipeline, prompts, gates, costs |
| 07 | [Delivery & PWA](./docs/07-delivery-and-pwa.md) | Inbox, email, push, WhatsApp |
| 08 | [Design system](./docs/08-design-system.md) | Principles, token contract, voice |
| 09 | [Roadmap](./docs/09-roadmap.md) | Phases, estimates, gates |
| 10 | [Security, privacy & legal](./docs/10-security-privacy-legal.md) | Threat model, copyright, compliance |
| 11 | [Business & GTM](./docs/11-business-and-gtm.md) | Pricing, unit economics, launch |
| 12 | [Open questions](./docs/12-open-questions.md) | Decisions needed, defaults |

---

## What is real, what is sample

| Area | State |
|---|---|
| Product plan | Complete first draft |
| Screens | High-fidelity, responsive, keyboard-friendly |
| Sample data | Illustrative fixtures; never presented as reporting |
| Design tokens | Provisional — awaiting the design guide |
| Firebase config | Rules + indexes drafted, no live project |
| Auth / Firestore data | Not wired |
| Engine | Skeleton contract only |
| Billing | Out of scope for v1 |
| PWA | Manifest, icons, service worker, offline page |

The rule for this phase: **every screen and document should make the next build decision cheaper.**

---

## Next decisions

1. **Design guide** — replace provisional warm-paper/vermilion tokens with the final system.
2. **Auth** — Google + email link, session cookie via Admin SDK.
3. **First vertical** — the docs recommend African fintech and AI developer tooling as the launch beachhead.
4. **Providers** — choose search, reader, and model vendors after a three-way benchmark.
5. **Email** — Resend for v1; keep the provider behind an adapter.

Private — plan phase, 2026.
