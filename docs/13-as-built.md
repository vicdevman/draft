# 13 · As built (beta)

Chapters 01–12 are the original plan. Where they differ, this page describes the code.

## Architecture decisions

| Plan | Built | Why |
|---|---|---|
| Cloud Run, Scheduler, Tasks | One worker on a VPS polling Firestore | Existing server, one process to operate, no inbound ports |
| Browser reads Firestore under security rules | All data access on the server; rules deny browsers | One place to enforce access |
| Separate reader API | Search provider returns page content | One fewer vendor |
| Eleven pipeline stages | Plan, search, select, write, audit, publish | Ranking is done by search score and publisher diversity |
| Resend | Email provider interface, SMTP by default | Providers can be swapped |
| Daily digest | One email per brief | Simpler; revisit from feedback |

## Trust gates, in order

1. Enough new independent publishers, or the run is skipped.
2. The writer sees only the numbered evidence and may decline.
3. A second model pass keeps, revises or drops each item; anything not cleared is dropped.
4. Code removes items whose citations do not exist.
5. The surviving sources must still meet the desk's minimum.
6. Public desks can require the curator's approval.

Limits of this: the audit is also a model and can miss errors, and only the first 3,500 characters of
each page are read.

## Data model

`users` (with `inbox`, `usage`), `desks`, `runs`, `briefs`, `subscriptions`, `outbox`, `feedback`,
`system`. Types are in `shared/types.ts`.

## Verification

- Unit tests: scheduling (including daylight saving), citation and audit gates, evidence selection,
  unsubscribe tokens.
- A browser run against Firebase emulators with stand-in search, model and SMTP servers covered
  sign-up, research, review, subscribe, skip, email, unsubscribe, access revocation, scheduling and
  deletion. This does not measure the quality of briefs from real providers.

## What to measure in the beta

Share of briefs rated useful, skip rate, failed runs, tokens per brief, whether people return the
following week, and any claim a reader finds unsupported.
