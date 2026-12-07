# Draft worker

A long-running Node process. Each poll it schedules due desks, claims queued runs, executes them and
sends queued email. It only serves `GET /health`.

| File | Role |
|---|---|
| `index.ts` | Loop, health endpoint, shutdown |
| `jobs.ts` | Scheduling, run claiming, email outbox |
| `engine/run.ts` | One research run, with its gates |
| `engine/search.ts` | Search provider interface (Tavily) |
| `engine/llm.ts` | OpenAI-compatible model client |
| `engine/brief.ts` | Prompts, schemas, citation and audit gates |
| `engine/evidence.ts` | Dedupe and source selection |

Run with `pnpm worker`. Deployment: [../DEPLOY.md](../DEPLOY.md).
