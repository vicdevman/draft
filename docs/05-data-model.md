# 05 · Data Model

> **Firestore is the source of truth. Denormalize for reads, normalize for writes, and never make the inbox do a join.**

---

## 1. Conventions

| Convention | Rule |
|---|---|
| **IDs** | Firestore auto-IDs for user-generated objects; deterministic IDs for joins (`{uid}_{deskId}`, `{briefId}_{uid}_{channel}`). |
| **Timestamps** | `Timestamp` in Firestore, ISO-8601 strings only at API boundaries. All storage is UTC. |
| **Money** | Integer micro-USD (`costMicroUsd`) to avoid float drift. |
| **Enums** | Lowercase snake or single words; validated by Zod before write. |
| **Denormalization** | Copy the fields the UI needs (`deskTitle`, `deskSlug`, `ownerName`) onto briefs and inbox items. |
| **Soft delete** | `deletedAt` on user content; hard delete via scheduled job. |
| **Versioning** | `schemaVersion` on desks and briefs for migrations. |
| **Large text** | Evidence and fetched pages live in subcollection docs, never inside a parent doc. Firestore's 1 MiB limit is real. |
| **Counters** | Simple transaction until 10k; sharded counters above that. |

---

## 2. Entity map

```
users/{uid}
  ├─ notifications/{id}          in-app notification items
  ├─ inbox/{briefId}             denormalized brief summaries (fast inbox)
  ├─ saves/{briefId}             saved briefs
  └─ usage/periods/{YYYY-MM}     metering

desks/{deskId}
  ├─ runs/{runId}
  │    ├─ steps/{stepId}         timeline + cost
  │    └─ evidence/{sid}         fetched source text
  ├─ ledger/{entryId}            coverage memory (dedupe)
  ├─ stats/{YYYY-MM-DD}          audience + delivery aggregates
  └─ counters/{shard}            sharded subscriber count (scale)

briefs/{briefId}                 published/generated content
subscriptions/{uid}_{deskId}     follow relationship + prefs
deliveries/{briefId}_{uid}_{ch}  per-channel send state
feedback/{id}
reports/{id}
invites/{code}
config/app                       feature flags, model routing, kill switches
sourceCache/{urlHash}            shared fetch cache
```

---

## 3. Collections

### 3.1 `users/{uid}`

| Field | Type | Required | Notes |
|---|---|---|---|
| `email` | string | yes | From Auth; verified state in Auth |
| `displayName` | string | yes | Editable |
| `photoURL` | string? | no | Auth or upload |
| `timezone` | string | yes | IANA, e.g. `Africa/Lagos`; default from browser |
| `locale` | string | yes | `en` for v1 |
| `plan` | string | yes | `free` \| `pro` \| `creator` \| `team` |
| `onboardingComplete` | boolean | yes | Drives redirect |
| `unreadCount` | number | yes | Denormalized; increment on fan-out |
| `fcmTokens` | array<{token, platform, createdAt}> | no | Max 10; prune stale |
| `notificationPrefs` | map | yes | See below |
| `createdAt` | timestamp | yes | |
| `lastActiveAt` | timestamp | yes | Updated at most once/hour |
| `deletedAt` | timestamp? | no | Soft delete |

`notificationPrefs`:

```
{
  email: true,
  push: false,
  digest: "daily",          // instant | daily | weekly | off
  digestTime: "07:00",
  quietHours: { start: "21:00", end: "07:00" },
  deskOverrides: true       // allow per-desk prefs in subscriptions
}
```

**Indexes:** `plan`, `lastActiveAt` (admin analytics only).

---

### 3.2 `desks/{deskId}`

| Field | Type | Required | Notes |
|---|---|---|---|
| `ownerId` | string | yes | `uid` |
| `slug` | string | public only | Unique, lowercase, `a-z0-9-`, 3–60 |
| `title` | string | yes | 3–60 |
| `tagline` | string? | public only | 40–160 |
| `description` | string? | public only | 40–600 |
| `intent` | string | yes | The standing question, 20–500 |
| `topics` | array<string> | yes | 1–10 chips |
| `keywords` | array<string> | no | Search boosters |
| `exclusions` | array<string> | no | Phrases/domains to avoid |
| `sources` | map | yes | See below |
| `cadence` | map | yes | See below |
| `depth` | string | yes | `quick` \| `standard` \| `deep` |
| `voice` | string | yes | `wire` \| `analyst` \| `conversational` \| `executive` |
| `language` | string | yes | `en` |
| `visibility` | string | yes | `private` \| `unlisted` \| `public` |
| `status` | string | yes | `draft` \| `active` \| `paused` \| `archived` |
| `standards` | map | yes | See below |
| `deliveryDefaults` | map | yes | `email`, `push`, `inApp` booleans |
| `approvalRequired` | boolean | yes | true for public v1 |
| `autoPublishAfter` | number? | no | Consecutive approvals; 0 = never |
| `stats` | map | yes | Denormalized counts |
| `nextRunAt` | timestamp? | active only | Engine tick query |
| `lastRunAt` | timestamp? | no | |
| `lastBriefAt` | timestamp? | no | |
| `runLock` | map? | no | `{ runId, expiresAt }` |
| `schemaVersion` | number | yes | Starts at 1 |
| `createdAt` | timestamp | yes | |
| `updatedAt` | timestamp | yes | |

`sources`:

```
{
  mode: "auto" | "custom",
  domains: ["techcabal.com", "cbn.gov.ng"],
  rss: ["https://example.com/feed.xml"],
  urls: ["https://example.com/watch-page"],
  excludeDomains: ["pinterest.com"]
}
```

`cadence`:

```
{
  frequency: "daily" | "weekdays" | "weekly" | "hourly" | "custom",
  days: [1,3,5],               // 0=Sun, for weekly/custom
  time: "07:00",               // local
  timezone: "Africa/Lagos",
  intervalMinutes: 60          // hourly/custom only, min 60
}
```

`standards`:

```
{
  minSources: 3,
  minCandidateScore: 55,
  maxItems: 8,
  dedupeWindowDays: 30,
  skipRatherThanPad: true,
  includeSkippedSection: true
}
```

`stats`:

```
{
  subscribers: 0,
  briefs: 0,
  runs: 0,
  skipRate: 0,
  avgOpenRate: 0,
  lastSubscriberAt: null
}
```

**Indexes**

| Query | Composite index |
|---|---|
| My desks | `ownerId ASC, createdAt DESC` |
| Public directory | `visibility ASC, status ASC, stats.subscribers DESC` |
| Engine tick | `status ASC, nextRunAt ASC` |
| Admin failures | `status ASC, lastRunAt DESC` |

---

### 3.3 `desks/{deskId}/runs/{runId}`

| Field | Type | Notes |
|---|---|---|
| `trigger` | string | `schedule` \| `manual` \| `first` \| `retry` \| `preview` |
| `slot` | string | Idempotency key, e.g. `2026-11-17T07:00:00Z` |
| `status` | string | `queued` \| `running` \| `ready` \| `skipped` \| `failed` \| `cancelled` |
| `skipReason` | string? | Human-readable, shown in inbox |
| `error` | string? | Human-readable, no stack traces |
| `startedAt` | timestamp | |
| `finishedAt` | timestamp? | |
| `durationMs` | number? | |
| `briefId` | string? | If ready |
| `chosen` | map? | `{ url, headline, publisher, score }` |
| `counts` | map | `{ candidates, read, domains, items }` |
| `usage` | map | `{ tokensIn, tokensOut, costMicroUsd, model }` |
| `stepSummary` | array | `[{ id, status, ms, costMicroUsd }]` |
| `attempt` | number | Starts at 1 |
| `checkpoint` | map? | Resume state (engine internal) |

**Subcollection `steps/{stepId}`**

| Field | Type |
|---|---|
| `title`, `status`, `startedAt`, `finishedAt`, `durationMs` | |
| `summary`, `error` | string |
| `tokensIn`, `tokensOut`, `costMicroUsd`, `model` | |
| `detail` | map (small, <10 KB) |

**Subcollection `evidence/{sid}`**

| Field | Type | Notes |
|---|---|---|
| `sid` | string | `S1..Sn` |
| `url`, `finalUrl` | string | |
| `title`, `publisher`, `publishedAt` | string | |
| `retrievedAt` | timestamp | |
| `text` | string | Truncated to ~20k chars; full page not stored beyond 90 days |
| `contentHash` | string | Dedupe |

> **Why a subcollection:** a 12-source evidence pack can exceed 200 KB. Keeping it out of the run doc makes run lists cheap and avoids the 1 MiB limit.

**Indexes:** `deskId ASC, startedAt DESC`; `status ASC, startedAt ASC` (watchdog).

---

### 3.4 `briefs/{briefId}`

The product. Keep it small enough to render in one read.

| Field | Type | Notes |
|---|---|---|
| `deskId` | string | |
| `runId` | string | |
| `ownerId` | string | For authz |
| `issueNumber` | number | Per desk |
| `status` | string | `generated` \| `in_review` \| `published` \| `archived` |
| `visibility` | string | Mirrors desk at publish time |
| `title` | string | 3–120 |
| `dek` | string | 40–240 |
| `whatChanged` | string | 2–3 sentences, 200–600 chars |
| `items` | array<map> | 3–12; see below |
| `pattern` | string? | Analytical close, 200–800 chars |
| `skipped` | array<{ title, reason }> | Optional "what we skipped" |
| `sources` | array<map> | `{ sid, title, url, publisher, publishedAt }` |
| `tags` | array<string> | Max 8 |
| `readingTimeMin` | number | |
| `wordCount` | number | |
| `curatorNote` | string? | Clearly attributed |
| `desk` | map | Denormalized `{ title, slug, ownerName, ownerAvatar, cadence }` |
| `model` | string | For transparency/debug |
| `costMicroUsd` | number | |
| `publishedAt` | timestamp? | |
| `createdAt` | timestamp | |
| `updatedAt` | timestamp | |
| `corrections` | array<{ at, note }> | Appended, never rewritten |

`items[]`:

```
{
  id: "i1",
  heading: "The convergence nobody announced",
  body: "Moniepoint, Kuda and OPay all published agent-banking APIs within eight days...",
  whyItMatters: "The agent network is becoming the rail, not a distribution channel.",
  watch: "Whether the CBN circular forces a common settlement layer.",
  sourceIds: ["S1", "S3"],
  claims: [
    { text: "all published agent-banking APIs within eight days", sids: ["S1","S3"], verdict: "supported" }
  ]
}
```

**Indexes**

| Query | Composite |
|---|---|
| Desk archive | `deskId ASC, status ASC, publishedAt DESC` |
| Public latest | `visibility ASC, status ASC, publishedAt DESC` (future discover) |
| Owner drafts | `ownerId ASC, status ASC, createdAt DESC` |

**Denormalization warning:** `desk.title`/`slug` are copied at publish time. If a curator renames a desk, run a background job to update recent briefs, or resolve the current title at render time from the desk doc (cached). v1 resolves at render for public pages; the denormalized copy is a fallback for the inbox.

---

### 3.5 `users/{uid}/inbox/{briefId}`

The fan-out makes the inbox a single, cheap query. No joins, no `in` queries across subscriptions.

| Field | Type | Notes |
|---|---|---|
| `briefId` | string | |
| `deskId` | string | |
| `deskTitle` | string | Denormalized |
| `deskSlug` | string | |
| `title` | string | Brief title |
| `dek` | string | |
| `issueNumber` | number | |
| `itemCount` | number | |
| `sourceCount` | number | |
| `readingTimeMin` | number | |
| `publishedAt` | timestamp | Sort key |
| `readAt` | timestamp? | |
| `savedAt` | timestamp? | |
| `delivery` | map | `{ email, push, inApp }` statuses |
| `isPrivate` | boolean | UI hint |

**Index:** `publishedAt DESC` (single-field, automatic).

> **Write cost:** a public desk with 10k subscribers creates 10k inbox docs per issue. At ~$0.00000036 per write (Firestore pricing), that is ~$0.0036 per issue — acceptable. Chunk writes at 500 per batch and parallelize carefully.

---

### 3.6 `subscriptions/{uid}_{deskId}`

| Field | Type | Notes |
|---|---|---|
| `userId` | string | |
| `deskId` | string | |
| `status` | string | `active` \| `paused` \| `unsubscribed` |
| `channels` | map | `{ email, push, inApp }` |
| `frequency` | string | `instant` \| `daily` \| `weekly` |
| `source` | string | `discover` \| `share` \| `direct` \| `invite` |
| `createdAt` | timestamp | |
| `lastOpenedAt` | timestamp? | |
| `unsubscribeReason` | string? | |

**Indexes:** `userId ASC, status ASC`; `deskId ASC, status ASC`; `createdAt DESC` for growth charts.

> **Desk owners never read subscriber identities.** The engine reads them with Admin SDK to fan out. The curator sees aggregates only. This is a privacy promise, not just a rule.

---

### 3.7 `deliveries/{briefId}_{uid}_{channel}`

| Field | Type | Notes |
|---|---|---|
| `briefId`, `deskId`, `userId` | string | |
| `channel` | string | `email` \| `push` \| `inapp` \| `whatsapp` |
| `status` | string | `pending` \| `sent` \| `delivered` \| `bounced` \| `failed` \| `skipped` |
| `providerId` | string? | Resend/FCM ID |
| `error` | string? | |
| `sentAt`, `deliveredAt`, `openedAt`, `clickedAt` | timestamp? | |
| `createdAt` | timestamp | |

**Indexes:** `briefId ASC, channel ASC, status ASC`; `userId ASC, createdAt DESC`.

---

### 3.8 `feedback/{id}`

| Field | Type |
|---|---|
| `briefId`, `deskId`, `userId` | string |
| `rating` | string (`useful` \| `partial` \| `not_useful`) |
| `note` | string? (max 500) |
| `createdAt` | timestamp |

**Indexes:** `deskId ASC, createdAt DESC`; `briefId ASC`.

---

### 3.9 `reports/{id}`

| Field | Type |
|---|---|
| `targetType` | `brief` \| `desk` \| `user` |
| `targetId` | string |
| `reporterId` | string |
| `reason` | `inaccurate` \| `spam` \| `copyright` \| `abuse` \| `other` |
| `detail` | string? |
| `status` | `open` \| `reviewing` \| `resolved` \| `dismissed` |
| `resolution` | string? |
| `createdAt`, `resolvedAt` | timestamp |

---

### 3.10 `desks/{deskId}/ledger/{entryId}`

The memory that stops repeats.

| Field | Type |
|---|---|
| `canonicalUrl` | string (normalized, no tracking params) |
| `titleFingerprint` | string (lowercased, punctuation-stripped, sorted tokens) |
| `publisher` | string |
| `coveredAt` | timestamp |
| `briefId` | string |
| `embedding` | vector? (phase 2) |

**Indexes:** `canonicalUrl ASC`, `coveredAt DESC`.

Retention: keep 180 days; older entries can be pruned unless the desk is high-cadence.

---

### 3.11 `desks/{deskId}/stats/{YYYY-MM-DD}`

Daily aggregates for the curator dashboard.

```
{
  date: "2026-11-17",
  subscribers: 1240,
  newSubscribers: 18,
  unsubscribes: 3,
  emailsSent: 1100,
  opens: 540,
  clicks: 120,
  pushesSent: 400,
  pushOpens: 90,
  readingMinutes: 2100
}
```

No PII. Aggregates only.

---

### 3.12 `users/{uid}/usage/periods/{YYYY-MM}`

```
{
  runs: 31,
  briefs: 28,
  tokensIn: 1_240_000,
  tokensOut: 310_000,
  costMicroUsd: 4_120_000,
  emailsSent: 28,
  pushesSent: 12,
  updatedAt: timestamp
}
```

Used for plan limits, cost caps, and the "your usage" screen.

---

### 3.13 `sourceCache/{sha256(url)}`

Shared across desks. The single biggest cost lever after model routing.

| Field | Type | Notes |
|---|---|---|
| `url`, `finalUrl` | string | |
| `title`, `publisher`, `publishedAt` | string | |
| `text` | string | Extracted, truncated |
| `contentHash` | string | Detect changes |
| `fetchedAt`, `expiresAt` | timestamp | TTL 6–24h depending on source type |
| `bytes`, `statusCode` | number | |
| `robotsAllowed` | boolean | |

TTL policy:

| Source type | TTL |
|---|---|
| News article | 6 hours |
| Blog / docs | 24 hours |
| Government / regulatory | 7 days |
| RSS feed | 15 minutes |

---

### 3.14 `config/app`

```
{
  flags: {
    engineEnabled: true,
    publicPublishingEnabled: true,
    newDesksEnabled: true,
    emailDeliveryEnabled: true,
    pushDeliveryEnabled: false,
    whatsappEnabled: false
  },
  models: {
    rank: "cheap-model-id",
    write: "strong-model-id",
    audit: "strong-model-id"
  },
  limits: {
    freeDesks: 1,
    proDesks: 5,
    maxItems: 12,
    maxRunCostUsd: 0.50,
    maxPublicSubscribers: 50000
  },
  announcement: null
}
```

Admin-only. Cached in memory for 60 seconds.

---

## 4. Example documents

### Desk

```json
{
  "ownerId": "u_8f2k",
  "slug": "african-fintech",
  "title": "African Fintech",
  "tagline": "What changed in African payments, banking and regulation this week.",
  "intent": "What changed in African fintech this week that a founder building payments should know about?",
  "topics": ["African fintech", "payments infrastructure", "CBN regulation"],
  "keywords": ["agent banking", "PSP licence", "settlement"],
  "exclusions": ["crypto price talk"],
  "sources": {
    "mode": "auto",
    "domains": ["techcabal.com", "cbn.gov.ng", "finextra.com"],
    "rss": [],
    "urls": []
  },
  "cadence": {
    "frequency": "weekly",
    "days": [1],
    "time": "07:00",
    "timezone": "Africa/Lagos"
  },
  "depth": "standard",
  "voice": "analyst",
  "language": "en",
  "visibility": "public",
  "status": "active",
  "standards": {
    "minSources": 3,
    "minCandidateScore": 55,
    "maxItems": 6,
    "dedupeWindowDays": 30,
    "skipRatherThanPad": true,
    "includeSkippedSection": true
  },
  "deliveryDefaults": { "email": true, "push": true, "inApp": true },
  "approvalRequired": true,
  "stats": { "subscribers": 1240, "briefs": 24, "runs": 30, "skipRate": 0.2 },
  "nextRunAt": "2026-11-23T06:00:00Z",
  "schemaVersion": 1,
  "createdAt": "2026-08-01T10:00:00Z",
  "updatedAt": "2026-11-17T09:31:00Z"
}
```

### Brief (abridged)

```json
{
  "deskId": "d_4k2",
  "runId": "r_9x1",
  "ownerId": "u_8f2k",
  "issueNumber": 24,
  "status": "published",
  "visibility": "public",
  "title": "Three Lagos banks shipped the same API in eight days",
  "dek": "What the convergence means for anyone building payments in Nigeria.",
  "whatChanged": "Moniepoint, Kuda and OPay all published agent-banking APIs within eight days, and a new CBN circular lands on 1 December. The timing is not a coincidence.",
  "items": [
    {
      "id": "i1",
      "heading": "The convergence nobody announced",
      "body": "All three APIs expose the same three primitives: agent onboarding, cash-in/cash-out, and a settlement webhook. The documentation differs; the shape does not.",
      "whyItMatters": "The agent network is becoming the rail, not a distribution channel. Build for it or build around it.",
      "watch": "Whether the CBN circular forces a common settlement layer.",
      "sourceIds": ["S1", "S3"],
      "claims": [
        {
          "text": "all three APIs expose agent onboarding and settlement webhooks",
          "sids": ["S1", "S3"],
          "verdict": "supported"
        }
      ]
    }
  ],
  "pattern": "The interesting question is not who shipped first. It is who owns the reconciliation layer when every bank exposes the same primitives.",
  "skipped": [
    { "title": "A ₦2bn funding round", "reason": "Press release only; no independent confirmation." }
  ],
  "sources": [
    { "sid": "S1", "title": "Moniepoint launches agent banking API", "url": "https://...", "publisher": "TechCabal", "publishedAt": "2026-11-14" },
    { "sid": "S3", "title": "CBN circular on agent banking", "url": "https://...", "publisher": "CBN", "publishedAt": "2026-11-10" }
  ],
  "readingTimeMin": 6,
  "wordCount": 1320,
  "desk": { "title": "African Fintech", "slug": "african-fintech", "ownerName": "Tunde A." },
  "publishedAt": "2026-11-17T07:00:00Z",
  "createdAt": "2026-11-17T06:52:00Z",
  "schemaVersion": 1
}
```

### Run (abridged)

```json
{
  "trigger": "schedule",
  "slot": "2026-11-17T07:00:00Z",
  "status": "ready",
  "startedAt": "2026-11-17T06:51:00Z",
  "finishedAt": "2026-11-17T06:55:12Z",
  "durationMs": 252000,
  "briefId": "b_7c1",
  "chosen": {
    "url": "https://techcabal.com/...",
    "headline": "Three Lagos banks shipped the same API in eight days",
    "publisher": "TechCabal",
    "score": 82
  },
  "counts": { "candidates": 38, "read": 9, "domains": 6, "items": 6 },
  "usage": { "tokensIn": 48200, "tokensOut": 9100, "costMicroUsd": 68000, "model": "strong-model" },
  "attempt": 1
}
```

---

## 5. Security rules

Rules protect direct client access. Server actions are the primary write path; the rules still enforce ownership.

### 5.1 Access matrix

| Collection | Read | Write |
|---|---|---|
| `users/{uid}` | Self; admin | Self (limited fields) |
| `users/{uid}/inbox` | Self | Server only |
| `users/{uid}/notifications` | Self | Self (mark read only) |
| `desks/{id}` | Owner; public if `visibility=public && status=active` | Owner (validated fields) |
| `desks/{id}/runs` | Owner; admin | Server only |
| `desks/{id}/evidence` | Owner; admin | Server only |
| `briefs/{id}` | Published + public; owner; subscribers (if unlisted) | Server only |
| `subscriptions/{id}` | Self; desk owner gets aggregate only (no direct read) | Self create/update; server |
| `deliveries/{id}` | Self | Server only |
| `feedback/{id}` | Self; desk owner aggregate | Self create |
| `reports/{id}` | Reporter; admin | Self create; admin update |
| `config/app` | Public (flags only) | Admin only |
| `sourceCache` | Server only | Server only |

### 5.2 Rules draft

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function signedIn() {
      return request.auth != null;
    }
    function isSelf(uid) {
      return signedIn() && request.auth.uid == uid;
    }
    function isAdmin() {
      return signedIn() && request.auth.token.admin == true;
    }
    function deskOwner(deskId) {
      return signedIn() &&
        get(/databases/$(database)/documents/desks/$(deskId)).data.ownerId == request.auth.uid;
    }
    function deskIsPublic(deskId) {
      let d = get(/databases/$(database)/documents/desks/$(deskId)).data;
      return d.visibility == 'public' && d.status == 'active';
    }

    match /users/{uid} {
      allow read: if isSelf(uid) || isAdmin();
      allow update: if isSelf(uid)
        && !request.resource.data.diff(resource.data).affectedKeys()
             .hasAny(['plan', 'unreadCount', 'deletedAt']);
      allow create: if isSelf(uid);
      match /notifications/{id} {
        allow read, update: if isSelf(uid);
        allow create, delete: if false; // server only
      }
      match /inbox/{briefId} {
        allow read: if isSelf(uid);
        allow update: if isSelf(uid)
          && request.resource.data.diff(resource.data).affectedKeys()
               .hasOnly(['readAt', 'savedAt']);
        allow create, delete: if false;
      }
      match /saves/{briefId} {
        allow read, write: if isSelf(uid);
      }
      match /usage/{doc=**} {
        allow read: if isSelf(uid) || isAdmin();
        allow write: if false;
      }
    }

    match /desks/{deskId} {
      allow read: if isAdmin()
        || (signedIn() && resource.data.ownerId == request.auth.uid)
        || (resource.data.visibility == 'public' && resource.data.status == 'active');
      allow create: if signedIn() && request.resource.data.ownerId == request.auth.uid;
      allow update, delete: if isAdmin()
        || (signedIn() && resource.data.ownerId == request.auth.uid);

      match /runs/{runId} {
        allow read: if isAdmin() || (signedIn() && deskOwner(deskId));
        allow write: if false;
        match /steps/{stepId} { allow read: if isAdmin() || (signedIn() && deskOwner(deskId)); }
        match /evidence/{sid} { allow read: if isAdmin() || (signedIn() && deskOwner(deskId)); }
      }
      match /ledger/{entryId} {
        allow read: if isAdmin() || (signedIn() && deskOwner(deskId));
        allow write: if false;
      }
      match /stats/{date} {
        allow read: if isAdmin() || (signedIn() && deskOwner(deskId));
        allow write: if false;
      }
    }

    match /briefs/{briefId} {
      allow read: if resource.data.status == 'published' && (
          resource.data.visibility == 'public'
          || (signedIn() && resource.data.ownerId == request.auth.uid)
          || (signedIn() && exists(/databases/$(database)/documents/subscriptions/$(request.auth.uid + '_' + resource.data.deskId)))
        )
        || isAdmin();
      allow write: if false; // server only
    }

    match /subscriptions/{subId} {
      allow read: if isAdmin() || (signedIn() && resource.data.userId == request.auth.uid);
      allow create: if signedIn()
        && request.resource.data.userId == request.auth.uid
        && subId == request.auth.uid + '_' + request.resource.data.deskId;
      allow update: if signedIn()
        && resource.data.userId == request.auth.uid
        && !request.resource.data.diff(resource.data).affectedKeys().hasAny(['deskId', 'userId']);
      allow delete: if signedIn() && resource.data.userId == request.auth.uid;
    }

    match /deliveries/{id} {
      allow read: if isAdmin() || (signedIn() && resource.data.userId == request.auth.uid);
      allow write: if false;
    }

    match /feedback/{id} {
      allow create: if signedIn() && request.resource.data.userId == request.auth.uid;
      allow read: if isAdmin() || (signedIn() && resource.data.userId == request.auth.uid);
      allow update, delete: if false;
    }

    match /reports/{id} {
      allow create: if signedIn() && request.resource.data.reporterId == request.auth.uid;
      allow read: if isAdmin() || (signedIn() && resource.data.reporterId == request.auth.uid);
      allow update, delete: if isAdmin();
    }

    match /config/{doc} {
      allow read: if true;      // flags are public; never secrets
      allow write: if isAdmin();
    }

    match /sourceCache/{id} {
      allow read, write: if false; // server only
    }
  }
}
```

> **Rules caveat:** `get()` and `exists()` cost reads. The brief rule does two lookups per read. For high-traffic public pages, serve with the Admin SDK (bypasses rules) and cache; rules are for client reads only.

### 5.3 Storage rules

```
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{uid}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == uid
                   && request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
    match /public/{allPaths=**} {
      allow read: if true;
      allow write: if false; // server only
    }
  }
}
```

---

## 6. Indexes

`firestore.indexes.json` should include at minimum:

| # | Collection | Fields |
|---|---|---|
| 1 | `desks` | `ownerId ASC, createdAt DESC` |
| 2 | `desks` | `visibility ASC, status ASC, stats.subscribers DESC` |
| 3 | `desks` | `status ASC, nextRunAt ASC` |
| 4 | `desks` | `status ASC, lastRunAt DESC` |
| 5 | `briefs` | `deskId ASC, status ASC, publishedAt DESC` |
| 6 | `briefs` | `visibility ASC, status ASC, publishedAt DESC` |
| 7 | `briefs` | `ownerId ASC, status ASC, createdAt DESC` |
| 8 | `desks/{id}/runs` | `status ASC, startedAt ASC` |
| 9 | `desks/{id}/runs` | `startedAt DESC` |
| 10 | `desks/{id}/ledger` | `canonicalUrl ASC` |
| 11 | `desks/{id}/ledger` | `coveredAt DESC` |
| 12 | `subscriptions` | `userId ASC, status ASC` |
| 13 | `subscriptions` | `deskId ASC, status ASC` |
| 14 | `deliveries` | `briefId ASC, channel ASC, status ASC` |
| 15 | `deliveries` | `userId ASC, createdAt DESC` |
| 16 | `feedback` | `deskId ASC, createdAt DESC` |

Single-field indexes (like `users/{uid}/inbox.publishedAt`) are created automatically.

---

## 7. Denormalization map

| Source | Copied to | When | Refresh |
|---|---|---|---|
| `desks.title/slug` | `briefs.desk`, `inbox.deskTitle` | publish | On rename (background job) |
| `desks.stats.subscribers` | `desks.stats` | subscribe/unsubscribe | Transaction |
| `briefs.title/dek` | `inbox` | fan-out | Never (immutable) |
| `users.displayName/photo` | `desks` public curator card | profile update | On read (cached) |
| `briefs.sourceCount` | `inbox.sourceCount` | fan-out | Never |
| `users.unreadCount` | `users.unreadCount` | fan-out / read | Increment/decrement |

---

## 8. Data lifecycle

| Data | Retention | Deletion |
|---|---|---|
| Briefs | Until desk/account deleted | Hard delete with desk |
| Evidence text | 90 days | Scheduled job |
| Run step details | 1 year | Scheduled job |
| `sourceCache` | TTL 6h–7d | Scheduled job |
| Ledger | 180 days | Scheduled job |
| Feedback | 2 years | Anonymize on user delete |
| Deliveries | 1 year | Scheduled job |
| Usage | 24 months | Aggregate then delete |
| Deleted users | 30-day grace | Hard delete all personal data; anonymize aggregates |

**Export:** a user can request a JSON export of their desks, briefs, subscriptions, and feedback. Delivered as a signed Storage URL, expires in 24 hours.

**Account deletion:** remove `users/{uid}`, `inbox`, `saves`, `notifications`, `subscriptions`; decrement desk subscriber counts; anonymize feedback; keep aggregate stats. Public briefs owned by the user are removed or reassigned with a curator note.

---

## 9. Migrations

- Every desk and brief has `schemaVersion`.
- Read paths tolerate missing fields with defaults.
- Migrations are idempotent scripts in `scripts/migrations/`, run manually or via a Cloud Run job.
- Never run a destructive migration without a Firestore export.
- Keep a `migrations/{name}` doc with `{ appliedAt, by, count }`.

---

## 10. Open questions

| # | Question | Default |
|---|---|---|
| D1 | Do we fan out inbox docs for private desks too? | Yes — one doc, consistent read path |
| D2 | Do we store full evidence text or only excerpts? | Excerpts (20k chars) for 90 days |
| D3 | Do we shard subscriber counters on day one? | No; transaction, revisit at 10k |
| D4 | Is `unlisted` in v1? | No; private/public only |
| D5 | Do we keep brief revisions? | Only corrections appended; no full version history |
| D6 | Do we use Firestore vector search for dedupe? | Phase 2; start with canonical URL + title fingerprint |
