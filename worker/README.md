# Draft Engine (skeleton)

The research engine. A single TypeScript HTTP service designed for **Cloud Run**.

> **Status:** contract skeleton. It answers `/health`, validates run input, and returns `501` for real runs. It does not read the web, call a model, write Firestore, or send email yet. That is deliberate: the pipeline gates are the product, and they should be implemented in order.

---

## Why a separate service

A real run takes minutes: scout, read, rank, synthesize, audit, compose. Next.js request limits and serverless timeouts are the wrong shape. Cloud Run gives long requests, scale-to-zero, retries, queue integration, and container portability — without owning a VPS.

```
Cloud Scheduler ──POST /internal/tick──▶ engine
Cloud Tasks     ──POST /internal/run───▶ engine ──▶ Firestore
Cloud Tasks     ──POST /internal/fanout▶ engine
Cloud Tasks     ──POST /internal/deliver▶ engine ──▶ Resend / FCM
```

All `/internal/*` calls are authenticated. In production, use Cloud Tasks/Scheduler **OIDC** tokens and verify the service account + audience. `ENGINE_SHARED_SECRET` exists for local development only.

---

## Run locally

```bash
cd worker
npm install
npm run dev          # tsx watch, http://localhost:8787
curl http://localhost:8787/health
```

Typecheck:

```bash
npm run typecheck
```

Test the run contract:

```bash
curl -X POST http://localhost:8787/internal/run \
  -H "content-type: application/json" \
  -H "x-engine-secret: dev-only-change-me" \
  -d '{"deskId":"d_african_fintech","slot":"2026-11-23T06:00:00Z","trigger":"manual"}'
```

Expected: `501` with `mode: "skeleton"` and every stage marked `pending`.

---

## Endpoints

| Method | Path | Caller | Current behaviour |
|---|---|---|---|
| `GET` | `/health` | Cloud Run probe | `200` with version + uptime |
| `POST` | `/internal/tick` | Cloud Scheduler, every 5 min | `202`, accepted, no DB work |
| `POST` | `/internal/run` | Cloud Tasks | Validates input, returns `501` skeleton result |
| `POST` | `/internal/fanout` | Cloud Tasks | `202`, accepted, no fan-out |
| `POST` | `/internal/deliver` | Cloud Tasks | `202`, accepted, no provider call |

### `/internal/run` input

```json
{
  "deskId": "d_african_fintech",
  "slot": "2026-11-23T06:00:00Z",
  "trigger": "schedule"
}
```

`slot` is the idempotency key. The first transaction must claim `deskId + slot`; a duplicate returns `200` and does nothing.

---

## Pipeline contract

Stages live in `pipeline/types.ts` and must stay aligned with [`docs/06-agent-workflow.md`](../docs/06-agent-workflow.md):

```
load-context → scout → normalize → rank → gate-candidates
             → harvest → gate-evidence → synthesize → verify
             → compose → persist → publish → fan-out → learn
```

Hard gates:

1. **Nothing clears the bar** → status `skipped`, human-readable reason, no brief.
2. **Fewer than `minSources`** → status `skipped`, reason, no padding.
3. **Audit finds unsupported claims** → cut or repair; never publish a claim without a source.
4. **Cost or time cap hit** → status `failed` (or `capped`), retry once with a cheaper profile.

The writer model has **no tools and no network**. It only sees the numbered evidence pack.

---

## Environment

| Variable | Purpose |
|---|---|
| `PORT` | HTTP port (Cloud Run sets 8080) |
| `ENGINE_SHARED_SECRET` | Local/dev internal auth |
| `FIREBASE_ADMIN_*` / ADC | Firestore, Auth, FCM |
| `OPENROUTER_API_KEY` | Model routing |
| `SEARCH_PROVIDER`, `SEARCH_API_KEY` | Scout |
| `READER_PROVIDER`, `READER_API_KEY` | Harvest |
| `RESEND_API_KEY`, `EMAIL_FROM` | Delivery |
| `MAX_RUN_COST_USD` | Hard per-run budget, default `0.50` |
| `MAX_RUN_MS` | Hard per-run wall clock, default `480000` |

In production, inject secrets with Secret Manager. Use Workload Identity for Firestore; do not ship a service-account JSON in the image.

---

## Deploy (when implemented)

```bash
gcloud run deploy draft-engine \
  --source worker \
  --region europe-west1 \
  --no-allow-unauthenticated \
  --min-instances 0 \
  --max-instances 10 \
  --timeout 900 \
  --set-env-vars MAX_RUN_COST_USD=0.50,MAX_RUN_MS=480000
```

Then create:

- A Cloud Scheduler job hitting `/internal/tick` every 5 minutes with OIDC.
- A Cloud Tasks queue (`draft-runs`) with a max concurrency of 4–8 and retry/backoff.
- A watchdog in the tick that marks runs `running` for more than 15 minutes as `failed`.

---

## What to build next

1. Firestore access + the run claim transaction.
2. `scout` and `harvest` behind a provider interface, with SSRF guards and a source cache.
3. `synthesize` with a Zod schema and no tools.
4. `verify` in a fresh context; cut unsupported claims.
5. Persist the brief, run, evidence, ledger, and usage.
6. Fan-out and delivery with idempotent task chunks.
7. Cost and duration instrumentation from day one.
