# Draft

> **The internet, on your desk.**
> A standing question, researched on a schedule, filed as a brief you can finish.

You define a question, set a cadence, and a research worker searches the web, writes a short cited
brief, audits it against its sources and delivers it in-app and by email. If there is not enough new
evidence it files a quiet run with the reason. Desks are private by default; public desks can be
subscribed to.

## What works

- Sign-up with Google or verified email; closed-beta allowlist; admin accounts
- Create, edit, pause, archive and delete desks; run now; daily, weekday and weekly schedules
- Research pipeline: plan → search → dedupe → source gate → write → audit → citation gate
- Review-before-publish for public desks; discover, subscribe, public desk and brief pages
- Inbox, saved briefs, email delivery with retries and one-click unsubscribe
- Brief ratings and beta feedback, visible in `/admin` with run and worker status
- Data export, account deletion, privacy notice and beta terms

Not built: billing, web push, WhatsApp, full-text search, teams.

## How it fits together

```
Browser ──▶ Next.js (Vercel) ──▶ Firestore ◀── Worker (VPS) ──▶ search · model · email
             sessions, actions      queue          scheduler, research, delivery
```

| Folder | Contents |
|---|---|
| `app/`, `components/`, `lib/` | Web app |
| `worker/` | Scheduler, research engine, email delivery |
| `shared/` | Types, validation, database, publishing, **email module** |
| `firebase/` | Rules (browser access denied) and indexes |
| `tests/` | Unit tests |
| `docs/` | Original product plan; [docs/13-as-built.md](docs/13-as-built.md) describes what was built |

## Run locally

Node 22+ and pnpm.

```bash
pnpm install
cp .env.example .env.local     # fill in; see DEPLOY.md
pnpm dev                       # web on :3000
pnpm dev:worker                # in a second terminal
```

`EMAIL_PROVIDER=console` prints emails instead of sending them.

| Command | Does |
|---|---|
| `pnpm test` | Unit tests |
| `pnpm lint` / `pnpm typecheck` | Static checks |
| `pnpm build` | Production build |
| `pnpm email:test you@example.com` | Sends a real test email |

## Deploy

See [DEPLOY.md](DEPLOY.md).
