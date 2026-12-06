# 01 · Product Thesis

> **Draft turns a standing question into a desk that reads the internet for you — and files a brief on schedule. Keep it private, or publish it and let people subscribe.**

---

## 1. The sentence

Every knowledge worker has a list of things they are supposed to keep up with:

- the companies in their pipeline
- the regulatory changes in their market
- the research in their field
- the tools shipping in their stack
- the neighborhood they are about to buy in
- the sport, hobby, or community they care about

That list is currently served by a mess of habits: Google Alerts, a folder of newsletters, a Twitter/X list, twelve browser tabs, a Feedly account abandoned in 2023, and a vague guilt that they are missing something.

Draft replaces that mess with **one standing question per desk**.

> "What changed in African fintech this week that a founder should know about?"
> "What shipped in AI developer tooling today that actually matters?"
> "What is happening in climate infrastructure financing in Europe?"
> "What should I know about the Oak Park housing market before Saturday?"

You write the question once. The desk holds it. Every morning — or every Monday, or every hour for the truly fast-moving — it files a brief.

---

## 2. Why the shape is a desk, not a feed

Feeds are optimized for **engagement**. Desks are optimized for **closure**.

| Feed | Desk |
|---|---|
| Infinite | Finite |
| Algorithm decides | You decide the question |
| Optimized for time spent | Optimized for time saved |
| Novelty | Relevance |
| More content | Less, better content |
| You scroll | You read, then leave |
| Generic | Yours |
| No memory | Remembers what it covered |

A desk has four properties a feed does not:

1. **Intent.** It knows what you are trying to decide, not just what you clicked.
2. **Cadence.** It runs on a rhythm you chose.
3. **Memory.** It will not send the same story twice.
4. **Accountability.** It can say "nothing cleared the bar" instead of inventing something to fill the slot.

That last property is the most important. **An empty brief is a feature.** It is the clearest possible signal that the desk is doing real work rather than generating plausible noise.

---

## 3. Why now

Five things changed between 2023 and 2026.

### 3.1 Retrieval got good and cheap

Search, reader, and extraction APIs (Jina, Exa, Tavily, Firecrawl) turn the open web into clean, structured text for cents. A pipeline can read 20–40 sources in a couple of minutes without building a crawler.

### 3.2 Structured generation became reliable

Frontier models now return schema-valid JSON consistently. That makes it possible to generate a *brief* — a typed object with items, claims, citations, and confidence — instead of a blob of prose that has to be regex-cleaned.

### 3.3 Inference costs collapsed

The cost of a high-quality research pass is now roughly **$0.03–$0.15 per brief** with model routing. That is low enough to give away a daily brief and still run a healthy gross margin. See [06 · Agent workflow](./06-agent-workflow.md#10-cost-model).

### 3.4 Delivery is ubiquitous

Email is universal. PWA push works on Android and desktop, and on iOS for installed apps. WhatsApp is the default communication layer in large markets. There is no longer a distribution excuse.

### 3.5 The AI-slop backlash created demand for trust

The web is now filling with generated summaries of summaries. The scarce good is not more text. It is **a source you trust, arriving on time, with the receipts**.

> **The market gap:** Google Alerts is free but dumb and noisy. Feedly is powerful but manual and enterprise-priced. Substack is human but publishing-first. Perplexity is query-first, not ambient. Nobody owns *personal intent + scheduled synthesis + public subscription* as one object.

---

## 4. The product in one screen

```
┌─────────────────────────────────────────────────────────────────────┐
│  GOOD MORNING, TUNDE                              Tue 17 Nov        │
│                                                                     │
│  3 briefs · 14 items · 2 desks skipped (nothing cleared the bar)    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  AFRICAN FINTECH                                    07:00 · 6 min  │
│  ─────────────────────────────────────────────────────────────────  │
│  Three Lagos banks shipped the same API in eight days.              │
│  Here is what that means for anyone building payments.              │
│                                                                     │
│  1. The convergence nobody announced                                │
│     Moniepoint, Kuda and OPay all published agent-banking APIs...   │
│     → Why it matters: the agent network is becoming the rail.       │
│                                                                     │
│  2. The licensing change behind it                                  │
│     A CBN circular effective 1 December changes...                  │
│                                                                     │
│  [ Read the brief ]                             9 sources · audited  │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  AI DEVELOPER TOOLING                               07:00 · 4 min  │
│  ...                                                                │
├─────────────────────────────────────────────────────────────────────┤
│  Quiet today: "Climate infrastructure" found 2 weak signals.        │
│  We skipped it rather than pad the brief. [ See what we found ]     │
└─────────────────────────────────────────────────────────────────────┘
```

Three surfaces, one object model:

| Surface | What it is |
|---|---|
| **Inbox** | The briefs from every desk you own or follow, in one place. The daily habit. |
| **Desk Studio** | Where you define the question, sources, cadence, voice, and standards. The control room. |
| **Public desk page** | A shareable, SEO-indexable page with sample briefs and a subscribe button. The growth surface. |

---

## 5. The three loops

The product only works if three loops reinforce each other.

### Loop 1 — The personal loop (retention)

```
define a question → get a brief → read / save / react → desk improves → next brief is better
```

The private desk is the habit. If this loop does not retain, nothing else matters. Success is **a user who opens their inbox before their social feeds**.

### Loop 2 — The public loop (growth)

```
owner publishes a desk → readers find it → subscribe → share a brief → more readers
```

Public desks are distribution. Every public desk page is an SEO surface, a share card, and a referral unit. The best ones become destinations in their own right.

### Loop 3 — The creator loop (supply)

```
expert sets taste → agent does the reading → expert approves → subscribers pay → expert earns
```

This is the loop that turns a tool into a platform. A creator does not need to write a 1,500-word essay every week. They need to know their field, define a good desk, and exercise judgment on what the agent found. **AI does the research. The human owns the taste.**

> **Sequencing insight:** private desks create retention, public desks create growth, creator economics create supply. Build in that order. Do not launch a creator marketplace before you have a product people open on their own.

---

## 6. What makes it different

Most competitors solve one slice. Draft's bet is that the **object** — a desk — is the right integration point.

| Product category | What they do well | What they miss |
|---|---|---|
| **Google Alerts** | Free, simple, ubiquitous | Keyword noise, no synthesis, no taste, no cadence control, no public layer |
| **Feedly / Inoreader** | Power-user control, RSS, AI filters | Manual setup, reading still required, enterprise pricing, no consumer subscription layer |
| **Substack / Beehiiv** | Human curation, subscriptions, payments | The human must write every issue; no personal desk; no automation |
| **Perplexity / ChatGPT** | Deep answers on demand | Query-first, not ambient; no schedule; no persistent intent; no inbox |
| **Particle / SmartNews** | Consumer-friendly summaries | Algorithmic general news, not user-defined beats; no public desks |
| **Slack/Teams news bots** | Where teams already work | Enterprise, shallow, no personal layer |
| **Enterprise CI tools** | Comprehensive, reliable | Expensive, analyst-only, not personal, not creator-friendly |

Draft's differentiated combination:

1. **Intent-first** — the desk is a standing question, not a search box.
2. **Scheduled synthesis** — arrives without being asked.
3. **Verified** — evidence pack + audit pass + inline sources.
4. **Honest** — can skip, and says why.
5. **Public by design** — one flip turns a private assistant into a publication.
6. **Subscribable** — email + in-app + push, with creator economics.
7. **Personal** — feedback and context make each desk yours.

No incumbent has all seven. That is the wedge.

---

## 7. What it is not

Clarity here saves months.

| Not this | Why |
|---|---|
| **A general news reader** | We do not compete with Apple News or Google News for broad coverage. We win on user-defined intent. |
| **A social network** | No public posting, likes, or follower graph beyond desk subscriptions. The unit is a desk, not a personality. |
| **A chatbot** | Chat is a setting inside a desk, not the product. The default experience is opening a finished brief. |
| **An RSS client** | RSS is one input, not the product. Most users will never configure a feed. |
| **A note-taking app** | Save/read-later is a feature, not the wedge. |
| **An AI article writer** | We are not helping people publish 1,500-word essays. We are helping them know what matters. |
| **A real-time alerting tool** | Instant alerts are a mode, not the default. The core promise is a considered brief. |

---

## 8. Who it is for

Detailed personas live in [02 · Market & opportunity](./02-market-and-opportunity.md). The short version:

| Persona | Standing question | Why they pay |
|---|---|---|
| **The operator** | "What changed in my market this week?" | Time, and not being blindsided |
| **The investor** | "What is moving in my sectors?" | Deal flow and pattern recognition |
| **The creator/expert** | "What should my audience know this week?" | A publication without writing every week |
| **The specialist** | "What shipped in my stack today?" | Staying current without scrolling |
| **The curious individual** | "What is happening with my hobby / city / community?" | A better relationship with the internet |

The first three are the beachhead. The last two are the expansion.

---

## 9. The trust architecture (the part most competitors skip)

A brief is only valuable if the reader believes it. Draft makes trust structural, not tonal.

```
   ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
   │   RETRIEVAL  │      │   EVIDENCE   │      │   WRITING    │
   │  search +    │ ───▶ │   PACK       │ ───▶ │  no web      │
   │  fetch       │      │  S1..Sn      │      │  access      │
   └──────────────┘      └──────────────┘      └──────┬───────┘
                                                       │
                                              ┌────────▼───────┐
                                              │     AUDIT      │
                                              │ fresh context  │
                                              │ cuts unsupported│
                                              └────────┬───────┘
                                                       │
                                              ┌────────▼───────┐
                                              │    PUBLISH     │
                                              │  every claim   │
                                              │  links to S#   │
                                              └────────────────┘
```

Four rules:

1. **The writer cannot browse.** It only sees the evidence pack. It cannot fetch a fact mid-sentence and dress it as retrieved.
2. **Every claim carries a source id.** If a claim cannot be attributed, it is cut — not guessed.
3. **A separate audit pass checks the draft against the evidence.** It has no stake in defending the text because it never saw the drafting conversation.
4. **The desk can skip.** If the evidence is thin or the candidate score is low, the run logs a reason instead of publishing filler.

This is the same discipline that makes the InnovationDraft desk credible, adapted to shorter, more frequent, personalized briefs. See [06 · Agent workflow](./06-agent-workflow.md).

---

## 10. The economics that make it a business

Most AI products have a brutal cost structure: every user costs money on every query. Draft has a better shape.

### Private desk
One user, one run, one brief. Cost is bounded by the desk's cadence and a per-user budget.

### Public desk
**One run, many subscribers.** The marginal cost of the 10,000th subscriber is an email and a push notification, not another research pass.

```
                    one public desk run
                           │
                 ┌─────────┴─────────┐
                 │  ~$0.03–$0.15     │
                 │  generation       │
                 └─────────┬─────────┘
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
    subscriber 1       subscriber 2  ...  subscriber 10,000
    ~$0.001 email      ~$0.001 email       ~$0.001 email
```

That is the structural reason public desks can be a subscription business while private desks remain a prosumer tool. Detailed unit economics live in [11 · Business & GTM](./11-business-and-gtm.md).

---

## 11. The moat

Models are a commodity. The moat is a stack of small, compounding advantages:

| Layer | Why it compounds |
|---|---|
| **Curator reputation** | Readers subscribe to taste, not to a model. Reputation takes time to build and is hard to copy. |
| **Subscriber graph** | Creators bring audiences; subscribers bring other subscribers. |
| **Feedback data** | Opens, reads, saves, clicks, and "was this useful?" train ranking per desk and per user. |
| **Source memory** | The ledger of what each desk covered prevents repeats and improves over time. |
| **Delivery reliability** | Inbox placement, push permission, WhatsApp templates — unglamorous and defensible. |
| **Taste** | Editorial judgment in the prompts, defaults, and presentation. Hard to benchmark, easy to feel. |

The model can be swapped in a week. The habit cannot.

---

## 12. Three horizons

### Horizon 1 — The personal desk (0–6 months)
Private desks for high-intent professionals. Daily/weekly briefs. In-app + email. Prove retention.

### Horizon 2 — The public desk (3–12 months)
Publish a desk, subscribe with one click, share briefs, creator analytics. Prove distribution and willingness to pay.

### Horizon 3 — The intelligence network (12–24 months)
Creator monetization, team desks, WhatsApp/Telegram, API, custom models, audio briefs, local-language desks. Prove the platform.

---

## 13. Non-goals for v1

Explicitly out of scope, to protect the first build:

- Billing and payouts (waitlist for Pro instead)
- Team workspaces and roles
- Native mobile apps (PWA only)
- WhatsApp/Telegram/Slack delivery
- Full-text search across briefs
- Comments and social features
- Custom domains for public desks
- Audio generation
- Multi-language UI (English only)
- On-device/offline generation
- An API for third-party developers

---

## 14. The bet, stated plainly

> If we can make a desk that reliably tells a busy person **what changed, why it matters, and what to do about it** — in under five minutes, with sources they trust, on a schedule they chose — then the private desk becomes a daily habit, the public desk becomes a publication, and the subscription layer becomes a business.

The risk is not that the technology fails. It is that the output is *fine* but not *trusted*, and that "fine" is not enough to change a habit. Everything in the product and pipeline should be aimed at trust.

---

## Open questions

| # | Question | Default if unanswered |
|---|---|---|
| T1 | Is the first market professional niches or general personal interests? | Professional niches — higher willingness to pay, clearer intent |
| T2 | Is the primary brand promise "personal research" or "publish a desk"? | Personal research first; publishing is the second act |
| T3 | Do public desks require approval before every brief? | Yes for the first month; auto-publish opt-in later |
| T4 | Is the name "Draft" final? | Working name; trademark/domain check before launch |
| T5 | Is the launch region English-first global or Africa-first? | Africa-first beachhead via the InnovationDraft audience, English-first product |
