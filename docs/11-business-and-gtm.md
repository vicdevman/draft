# 11 · Business & Go-to-Market

> **Private desks are a prosumer subscription. Public desks are a media business. Build the first, earn the right to build the second.**

---

## 1. Business model at a glance

| Stream | Who pays | Price | When |
|---|---|---|---|
| **Pro** | Individuals with high information needs | $9/mo or $90/yr | After retention proof |
| **Creator** | Experts publishing public desks | $19/mo | After 1k active users |
| **Creator Pro** | Full-time creators with paid audiences | $39/mo + 10% | After 100 creators |
| **Team** | Small teams sharing intelligence | $29/user/mo | Phase 7 |
| **Paid desk subscriptions** | Subscribers to a creator's desk | $5–$25/mo, creator sets | Phase 6+ |
| **API / white-label** | Platforms and newsletter operators | Usage-based | Phase 7+ |

**V1 is free.** The limits exist in code so paid plans can be switched on without a refactor.

---

## 2. Pricing

### 2.1 Plans

| | **Free** | **Pro** | **Creator** | **Creator Pro** |
|---|---|---|---|---|
| Price | $0 | $9/mo · $90/yr | $19/mo | $39/mo + 10% |
| Private desks | 1 | 5 | 5 | 15 |
| Public desks | 0 | 3 | Unlimited | Unlimited |
| Cadence | Weekly | Daily + custom | Daily + custom | Hourly (business hours) |
| Items per brief | 5 | 10 | 10 | 12 |
| Custom sources | — | ✅ | ✅ | ✅ |
| Push | — | ✅ | ✅ | ✅ |
| Run now | 1/week | 3/day | 10/day | 50/day |
| Archive | 30 days | Unlimited | Unlimited | Unlimited |
| Subscriber analytics | — | Basic | Full | Full + export |
| Paid subscriptions | — | — | — | ✅ |
| Custom domain | — | — | — | ✅ |
| Team seats | — | — | — | 3 |
| Support | Community | Email | Priority | Priority |

### 2.2 Why these prices

- **$9** sits below ChatGPT/Perplexity Pro ($20) and above the "free" anchor. It is an impulse purchase for a professional, not a budget decision.
- **$19** for creators is priced against a newsletter tool (Beehiiv ~$39+) and a ghostwriter (hundreds). It is cheap if it saves one afternoon a month.
- **Annual** at 2 months free improves cash flow and retention.
- **Free** must be useful enough to form a habit but not enough to replace Pro: one desk, weekly, five items.

### 2.3 What we deliberately do not charge for

- Reading a public brief.
- Subscribing to a public desk (until creators set a price).
- Email delivery.
- Data export.
- Accessibility.

---

## 3. Unit economics

### 3.1 Cost per brief

| Component | Lean | Typical | Heavy |
|---|---|---|---|
| Search | $0.002 | $0.006 | $0.012 |
| Rank (cheap model) | $0.001 | $0.002 | $0.004 |
| Reader/fetch | $0.003 | $0.008 | $0.020 |
| Synthesize (strong) | $0.015 | $0.050 | $0.120 |
| Audit (strong) | $0.010 | $0.035 | $0.080 |
| Compose/infra | $0.001 | $0.001 | $0.002 |
| **Total** | **$0.032** | **$0.102** | **$0.238** |

Target: **$0.05–$0.10 per brief** at p50, with caching and model routing.

### 3.2 Pro plan margin

| Scenario | Briefs/mo | Cost/brief | Generation cost | Delivery/infra | Total cost | Revenue | Gross margin |
|---|---|---|---|---|---|---|---|
| Lean | 30 | $0.05 | $1.50 | $0.30 | $1.80 | $9 | **80%** |
| Typical | 30 | $0.10 | $3.00 | $0.30 | $3.30 | $9 | **63%** |
| Heavy | 30 | $0.20 | $6.00 | $0.30 | $6.30 | $9 | **30%** |
| Annual | 30 | $0.10 | $3.00 | $0.30 | $3.30 | $7.50/mo | **56%** |

> **Implication:** Pro at $9 is healthy only if cost per brief stays near $0.10. If the frontier model is expensive, either raise Pro to $12 or cap daily Pro desks at 3. Do not launch an unlimited daily plan at $9.

### 3.3 Creator plan margin

One public desk, weekly, 1,000 subscribers:

| Cost | Per issue | Per month |
|---|---|---|
| Generation | $0.10 | $0.43 |
| Email (1,000) | $0.40 | $1.72 |
| Infra | $0.02 | $0.09 |
| **Total** | **$0.52** | **$2.24** |

Revenue $19/mo → **88% gross margin** before support. At 10,000 subscribers and weekly cadence, email is ~$17/mo, still healthy at $19, but a daily desk with 10k subscribers would be ~$74/mo in email alone. **Price by cadence and audience size, or move large creators to a usage component.**

### 3.4 The public-desk leverage

```
Private desk: 1 user  → 1 generation → 1 brief
Public desk:  N users → 1 generation → N deliveries
```

This is the structural reason the business can be a platform rather than a tool. The marginal cost of a subscriber is email + push, not research.

### 3.5 Payment economics (the uncomfortable truth)

At a $5/mo paid desk subscription:

| Item | Amount |
|---|---|
| Subscriber pays | $5.00 |
| Payment processing (~3.5% + $0.30) | −$0.48 |
| Platform take (10%) | −$0.50 |
| Creator receives | $4.02 |
| Platform net | $0.02 |

**Micropayments at $5 are not a business.** Options:

1. **Start with SaaS, not take rates.** Charge creators $19/mo and let them keep 100% of subscriptions (they handle payment links). Add marketplace later.
2. **Set a $9–$15 minimum** for paid desks.
3. **Bundle:** creator pays $39/mo and the platform handles payments for a 10% take; processing is borne by the creator.
4. **Annual only** for paid desks to reduce processing overhead.

**Recommendation:** v1 Creator = SaaS. Paid subscriptions in phase 6 with a $9 minimum and creator-borne processing. Do not build a marketplace on $5 micropayments.

---

## 4. Go-to-market

### 4.1 The sequence

```
0. Validate      landing + waitlist + 20 interviews + 3 sample desks
1. Concierge     20 hand-built desks, weekly calls
2. Private beta  200 invites, 3 verticals, measure retention
3. Public beta   10 creator desks, referrals, SEO
4. Paid launch   Pro + Creator, annual plans
5. Scale         partnerships, WhatsApp, teams
```

### 4.2 Phase 0 — Validate (2–3 weeks, before building much)

| Action | Output |
|---|---|
| Landing page with 3 live sample desks | Email capture, positioning test |
| 20 interviews with ICP A/B/C | Patterns, willingness to pay, current spend |
| Concierge: build 10 desks by hand | Real briefs, real feedback |
| Price test: $9 vs $12 vs $19 | Van Westendorp or simple switch |
| Channel test: email vs WhatsApp | Preference by segment |

**Kill criteria:** fewer than 5 of 20 interviewees ask "can I use this today?" → the pain is not acute enough; narrow the vertical.

### 4.3 Phase 1 — Concierge (4 weeks)

- Recruit 20 design partners from interviews and the InnovationDraft audience.
- Build their desks by hand; run the pipeline manually.
- Weekly 20-minute calls; watch them read the brief.
- Measure: open rate, read depth, "useful" rating, time saved.
- Iterate prompts, sources, and format weekly.

**Goal:** 10 users who would be "very disappointed" if the product disappeared.

### 4.4 Phase 2 — Private beta (6 weeks)

- 200 invites across 3 verticals.
- Self-serve onboarding, private desks, email + in-app.
- Referral: invite 2 colleagues, get a month of Pro.
- Weekly changelog and a public roadmap.
- Instrument everything; run one experiment per week.

### 4.5 Phase 3 — Public beta / creator supply (8 weeks)

- Recruit **20 curated creators** in 3 verticals.
- Offer: free Creator plan for 6 months + $100–$300 launch stipend + promotion.
- Desk-in-a-box: title, intent, sources, voice, first 3 briefs reviewed.
- Each creator brings an audience; each public desk is an SEO page.
- Launch with a public directory and a "desk of the week" feature.

**Why pay creators:** supply is the cold-start problem. 20 good desks beat 2,000 empty ones.

### 4.6 Phase 4 — Paid launch

- Pro and Creator plans.
- Annual discount.
- Grandfather beta users for 3 months.
- Launch on Product Hunt, Hacker News, LinkedIn, and in creator audiences.
- Case studies: "How [curator] publishes a weekly brief in 20 minutes."

---

## 5. Acquisition channels

| Channel | Cost | Speed | Durability | Priority |
|---|---|---|---|---|
| **Creator-led public desks** | Stipends + time | Medium | High | 1 |
| **SEO on public desk pages** | Content + engineering | Slow | High | 2 |
| **Word of mouth / shared briefs** | Product | Slow | High | 3 |
| **Communities** (Slack, Discord, WhatsApp) | Time | Fast | Medium | 4 |
| **Newsletter cross-promotion** | Swaps | Fast | Medium | 5 |
| **LinkedIn** | Time | Medium | Medium | 6 |
| **Product Hunt / HN** | Time | One-shot | Low | 7 |
| **Paid ads** | $$$ | Fast | Low | 8 (only after retention) |

### 5.1 SEO strategy

Public desk pages are the SEO surface. Each should have:

- A unique, keyword-rich title and description.
- The latest brief in full (fresh content).
- An archive of past briefs (depth).
- Structured data (`Article`, `Periodical`, `Person`).
- Internal links to related desks.
- ISR with a 1-hour revalidate.
- Clean URLs: `/d/african-fintech`, `/b/three-lagos-banks-shipped-the-same-api`.

**Quality gate:** no programmatic pages until 50 public desks exist. Thin AI pages will be penalized.

### 5.2 Referral

```
Invite a colleague → they get 1 month Pro → you get 1 month Pro
```

Cap at 6 months. Track with a signed referral code.

### 5.3 Creator launch kit

- A 30-minute onboarding call.
- A pre-filled desk based on their beat.
- 3 sample briefs to review.
- A launch post template and a share card.
- A "how to curate" one-pager: what to approve, what to cut, how to add a note.
- A direct line to support for the first month.

---

## 6. Metrics

### 6.1 North star

**Weekly Briefs Read (WBR)** — briefs read at least 50% by unique users in a week.

Why:
- It requires supply (a brief exists).
- It requires delivery (it arrived).
- It requires value (someone read it).
- It cannot be gamed by sending more email.

### 6.2 Metrics tree

```
WBR
├── Activated users
│   ├── Signup → desk created
│   ├── Desk created → first brief opened
│   └── Time to first brief
├── Desks per active user
├── Briefs per desk per week
├── Open rate
│   ├── Email deliverability
│   ├── Subject quality
│   └── Digest timing
├── Read depth
│   ├── Brief length
│   ├── Item quality
│   └── Format
└── Retention
    ├── D7 / D30
    ├── Unsubscribe rate
    └── Feedback score
```

### 6.3 Targets (first 6 months)

| Metric | Target |
|---|---|
| Signup → desk created | ≥ 60% |
| Desk → first brief opened | ≥ 75% |
| D7 retention (activated) | ≥ 30% |
| D30 retention | ≥ 20% |
| Weekly brief open rate | ≥ 50% |
| "Useful" rating | ≥ 60% |
| Unsubscribe | < 2%/mo |
| Cost per brief | < $0.15 |
| Public desks reaching 50 subscribers in 60 days | ≥ 30% |
| Paid conversion (after launch) | ≥ 4% |

### 6.4 Guardrail metrics

| Metric | Why |
|---|---|
| Email bounce rate | < 2% |
| Spam complaint rate | < 0.1% |
| Push permission grant rate | > 40% |
| p95 run time | < 4 min |
| Run failure rate | < 2% |
| Skip rate | 5–20% |
| Correction reports | < 1 per 1,000 briefs |
| Support tickets per 100 users | < 5 |

---

## 7. Experiments backlog

| # | Hypothesis | Metric | Effort |
|---|---|---|---|
| 1 | Preset topics increase activation vs blank intent | Desk created | S |
| 2 | A sample brief before signup increases signup | Signup rate | M |
| 3 | Weekly default retains better than daily | D30 | S |
| 4 | One digest outperforms per-desk email | Open rate, unsub | M |
| 5 | "What we skipped" increases trust | Useful rating | S |
| 6 | Source count on the card increases opens | Open rate | S |
| 7 | A curator note increases public desk subscribes | Subscribe rate | S |
| 8 | $12 vs $9 Pro | Revenue, conversion | M |
| 9 | Push ask after first brief vs after first week | Grant rate | S |
| 10 | Public desk page with full latest brief vs teaser | Subscribe rate, SEO | M |
| 11 | Referral 1 month vs 2 weeks | Invites sent | S |
| 12 | Annual-first pricing | Cash, churn | M |

Run one at a time. Pre-register the metric and the decision rule.

---

## 8. 12-month scenarios

Assumptions: launch paid at month 4, $9 Pro / $19 Creator, modest creator supply, no paid ads.

| Scenario | Signups | Activated | Paying Pro | Creators | MRR (month 12) | ARR run-rate |
|---|---|---|---|---|---|---|
| **Bear** | 3,000 | 1,000 | 200 | 20 | $1.8k + $0.4k = **$2.2k** | ~$26k |
| **Base** | 15,000 | 6,000 | 1,500 | 200 | $13.5k + $3.8k = **$17.3k** | ~$208k |
| **Bull** | 60,000 | 30,000 | 8,000 | 1,000 | $72k + $19k = **$91k** | ~$1.1M |

These are planning scenarios, not forecasts. The biggest lever is not pricing; it is **activation and D30 retention**. A product with 40% D30 and 5% conversion beats a product with 20% D30 and 10% conversion.

---

## 9. Partnerships

| Partner type | What they get | What we get |
|---|---|---|
| **Newsletter operators** | Automated research for their beat | Distribution to their audience |
| **Communities** (Slack, Discord, WhatsApp) | A free desk for the community | Warm users, feedback |
| **Podcasts** | A brief for the show notes | Host-read ads, credibility |
| **Data providers** | Distribution | Better sources, co-marketing |
| **BSPs** (WhatsApp) | A new customer | Delivery in key markets |
| **Accelerators / VCs** | Portfolio intelligence | Batch onboarding, credibility |

Start with 3 newsletter operators in the launch vertical. A single operator with 20k engaged readers is worth more than a Product Hunt launch.

---

## 10. What would make us change the model

| Signal | Pivot |
|---|---|
| Private desks retain but do not convert | Raise Pro value (more desks, team sharing) or introduce usage-based pricing |
| Public desks grow but creators churn | Reduce creator effort (auto-publish, more editing tools) or pay a revenue share |
| Users want team, not personal | Go B2B: team desks, Slack delivery, admin |
| AI costs stay high | Move to cheaper models for synthesis, cache aggressively, cap free tier |
| General consumer demand is weak | Focus on 2–3 high-value verticals and sell annual plans |
| Email deliverability is poor | Move to in-app/push first; consider WhatsApp |

---

## 11. Launch checklist

### Product
- [ ] Onboarding creates a desk in < 90 seconds.
- [ ] First brief arrives in < 3 minutes.
- [ ] Email + push + in-app work.
- [ ] Public desk page + subscribe flow.
- [ ] Feedback + report flows.
- [ ] Export + delete.

### Trust
- [ ] Sources on every brief.
- [ ] Audit pass cuts unsupported claims.
- [ ] "What we skipped" visible.
- [ ] AI disclosure.
- [ ] Corrections policy.

### Business
- [ ] Pricing page and waitlist.
- [ ] Stripe products and entitlements.
- [ ] Terms, privacy, content policy.
- [ ] Refund policy.
- [ ] Support inbox.

### Growth
- [ ] 10 creator desks live.
- [ ] OG images for desks and briefs.
- [ ] Sitemap + robots.
- [ ] Referral program.
- [ ] Launch post + demo video.
- [ ] 20 design partners briefed.

### Ops
- [ ] Sentry + uptime alerts.
- [ ] Cost dashboard.
- [ ] Kill switches.
- [ ] Firestore backup.
- [ ] Incident runbook.

---

## Open questions

| # | Question | Default |
|---|---|---|
| B1 | Is Pro $9 or $12? | Test $9 vs $12 at beta |
| B2 | Does the free tier include public desks? | No |
| B3 | SaaS or take rate for creators? | SaaS first; take rate later |
| B4 | Is the annual plan 2 months free? | Yes |
| B5 | Do we offer a student/nonprofit discount? | Later |
| B6 | Do we raise or bootstrap? | Bootstrap to beta; decide after retention |
| B7 | Which launch vertical gets the first 10 creators? | African fintech + AI dev tooling |
