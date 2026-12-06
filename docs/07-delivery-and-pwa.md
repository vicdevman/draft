# 07 · Delivery, Notifications & PWA

> **The brief is not delivered until it is read. The product is the inbox, not the database.**

---

## 1. Channel strategy

| Channel | Role | Default | Why |
|---|---|---|---|
| **In-app inbox** | Canonical record | Always on | Fast, searchable, no permission required, owns the habit |
| **Email** | Universal reach | On | Works for everyone, shareable, no install |
| **Web push** | Timely nudge | Off, opt-in | High signal, but permission is fragile and iOS requires install |
| **WhatsApp** | Regional default | Later | Where many target users actually live |
| **Telegram / Slack** | Power users / teams | Later | High engagement in tech communities |
| **SMS** | Fallback | No | Cost and spam risk |

**The rule:** in-app is the source of truth; every other channel is a notification that points back to it.

---

## 2. The notification budget

Notification fatigue is the fastest way to lose a subscriber. Treat attention as a finite budget.

### 2.1 Defaults

| Rule | Default |
|---|---|
| **One email per user per day** | All desks batched into a single digest at the user's chosen time |
| **One push per user per day** | Only if the user opted in; batched similarly |
| **Per-desk push** | Off; opt-in per desk |
| **Instant alerts** | Only for watchlists; max 3/day |
| **Quiet hours** | 21:00–07:00 local |
| **Weekly cap** | 7 emails, 14 pushes |
| **Skipped runs** | No push/email; shown as a quiet row in the inbox |
| **Failed runs** | Notify the owner once, with a fix action |
| **New subscriber** | Daily rollup to the curator, not per subscriber |

### 2.2 Digest vs. per-desk

Users choose one of three modes:

| Mode | Behavior | Best for |
|---|---|---|
| **One digest** (default) | All desks in one email at 07:00 | Most users |
| **Per desk** | One email per desk, at each desk's time | Power users with 3+ desks |
| **Inbox only** | No email; push only for watchlists | People who live in the app |

The digest is assembled from `users/{uid}/inbox` (unread briefs since the last digest). It includes:

- A one-line summary per desk.
- The lead item from each brief.
- A "quiet desks" line if any skipped.
- One CTA per brief.

### 2.3 Quiet hours

- Stored as local times + timezone on the user.
- Push and non-transactional email are held until the window ends.
- The digest time overrides quiet hours if the user explicitly sets it.
- A skipped/failed notification is never sent during quiet hours unless the user opts in.

---

## 3. In-app inbox

### 3.1 Data

The inbox is a fan-out collection, not a query across subscriptions:

```
users/{uid}/inbox/{briefId}
  briefId, deskId, deskTitle, deskSlug,
  title, dek, issueNumber, itemCount, sourceCount,
  readingTimeMin, publishedAt, readAt, savedAt,
  delivery: { email, push, inApp },
  isPrivate
```

This makes the inbox a single `orderBy('publishedAt', 'desc').limit(30)` query. No joins, no `in` clauses, no N+1.

### 3.2 Behavior

| Action | Implementation |
|---|---|
| Load | Realtime listener, last 30 days, 30 items, cached offline |
| Pagination | `startAfter(lastPublishedAt)` cursor, 30 at a time |
| Unread badge | `users.unreadCount`, incremented on fan-out, decremented on read |
| Mark read | Set `readAt`; idempotent |
| Save | Write `users/{uid}/saves/{briefId}`; mirror `savedAt` |
| Filter | By desk, unread, saved; client-side on the loaded window |
| Quiet rows | Skipped runs appear as `type: "skipped"` entries, not briefs |

### 3.3 Offline

Firestore's offline cache gives the inbox a useful offline state for free. The PWA shell should show:

- Last synced briefs.
- A banner: "Offline — showing your last synced briefs."
- No write actions except save (queued).

### 3.4 Performance

- Keep inbox docs under 2 KB.
- Do not store the full brief body; fetch it on open and cache it.
- Use `snapshot.docChanges()` to animate only new items.
- Cap the listener at 30 docs; infinite scroll is unnecessary.

---

## 4. Email

### 4.1 Stack

| Layer | Choice | Why |
|---|---|---|
| Sending | **Resend** `[DEFAULT]` | Great DX, React Email, batch API, webhooks |
| Templates | **React Email** | Typed components, preview server, plain-text generation |
| Broadcasts (creator) | Resend Broadcasts or Loops later | Audience management, scheduling |
| Transactional | Resend | Auth magic links, receipts, alerts |
| Inbound | Resend Inbound or Postmark | Support, replies, unsubscribe |

### 4.2 Deliverability checklist

- [ ] Dedicated sending subdomain: `mail.draft.example`, not the root domain.
- [ ] SPF, DKIM, DMARC (`p=none` → `p=quarantine` after warm-up).
- [ ] Separate transactional and broadcast streams.
- [ ] Warm up: 50 → 200 → 1,000 → 10,000 per day over 2–3 weeks.
- [ ] Plain-text alternative for every email.
- [ ] `List-Unsubscribe` and `List-Unsubscribe-Post` headers (RFC 8058).
- [ ] One-click unsubscribe without login.
- [ ] Physical mailing address in the footer.
- [ ] Bounce and complaint webhooks; suppress hard bounces and complainers immediately.
- [ ] No image-only emails; no URL shorteners; no misleading subjects.
- [ ] Authentication alignment (From domain matches DKIM).
- [ ] Monitor Google Postmaster Tools and Resend reputation.

### 4.3 Email anatomy

```
From: African Fintech <african-fintech@mail.draft.example>
Subject: Three Lagos banks shipped the same API in eight days
Preheader: What the convergence means for anyone building payments.

┌──────────────────────────────────────────────┐
│  DRAFT                                       │
│                                              │
│  AFRICAN FINTECH · Issue #24                 │
│                                              │
│  Three Lagos banks shipped the same API      │
│  in eight days                               │
│                                              │
│  What the convergence means for anyone       │
│  building payments in Nigeria.               │
│                                              │
│  WHAT CHANGED                                │
│  Moniepoint, Kuda and OPay all published...  │
│                                              │
│  1. The convergence nobody announced         │
│     [2–3 sentence summary]                   │
│     → Why it matters: ...                    │
│                                              │
│  [ Read the full brief → ]                   │
│                                              │
│  6 min read · 9 sources · audited            │
│                                              │
│  ─────────────────────────────────────────   │
│  You're receiving this because you           │
│  subscribed to African Fintech.              │
│  Manage preferences · Unsubscribe            │
│  Draft · [address]                           │
└──────────────────────────────────────────────┘
```

**Rules**

- One primary CTA. The subject line is the brief title, not marketing.
- Show the source count and reading time above the fold.
- No tracking pixels if it hurts deliverability; use click tracking + in-app milestones instead. `[DEFAULT]` no open pixel for v1; rely on clicks.
- Include an AI disclosure in the footer: "This brief was researched and drafted with AI, reviewed by [Curator]."

### 4.4 Digest assembly

A scheduled job runs at each user's digest time (or hourly, selecting users whose local time matches):

```
1. read user prefs + timezone
2. if quiet hours and not explicit digest time → hold
3. read unread inbox items since lastDigestAt (max 10)
4. if none → skip
5. group by desk, sort by publishedAt
6. render digest template
7. send via Resend batch
8. update user.lastDigestAt
```

**Failure:** if email fails, the inbox still has the brief. Do not retry more than 3 times; surface a "delivery issue" in settings if it persists.

### 4.5 Unsubscribe

- Signed token in the URL: `HMAC(userId + deskId + secret)`.
- One click → confirmation page → unsubscribe.
- Do not require login.
- Honor immediately (suppress list).
- Offer "pause for 30 days" as an alternative to unsubscribe.
- Ask one optional reason.

---

## 5. Web push (PWA)

### 5.1 Stack

- **FCM** for token management and delivery.
- **Service worker** for background messages and click handling.
- **Web Push API** under the hood.
- `firebase/messaging` in the client.

### 5.2 Permission UX

Never ask on page load. Ask after **the first brief is read** and the user has demonstrated intent.

```
After the first brief:
┌────────────────────────────────────────────────────┐
│  Want a nudge when your desk files a new brief?    │
│                                                    │
│  [ Turn on notifications ]   [ Not now ]           │
│                                                    │
│  You can change this anytime in settings.          │
└────────────────────────────────────────────────────┘
```

Rules:

- One ask per user per 30 days. If denied, do not re-prompt; show a settings row instead.
- Explain the value in one sentence.
- On iOS, explain that the app must be installed to the Home Screen first.
- Never gate the product behind push permission.

### 5.3 iOS caveat

Web push on iOS requires:

- iOS 16.4+.
- The site added to the Home Screen (installed PWA).
- Safari, not an in-app browser.

So the iOS flow is:

```
Safari → "Add to Home Screen" prompt → open installed app → request permission
```

Email remains the primary channel on iOS. Do not over-invest in iOS push at launch.

### 5.4 Service worker

```js
// public/firebase-messaging-sw.js
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");

firebase.initializeApp({ /* public config */ });
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title, body, briefId } = payload.data ?? {};
  self.registration.showNotification(title ?? "New brief", {
    body,
    icon: "/icons/icon-192.png",
    badge: "/icons/badge-72.png",
    data: { url: `/b/${briefId}` },
    tag: briefId,          // replace duplicates
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
```

**Token registration**

```ts
const token = await getToken(messaging, { vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY });
await fetch("/api/push/register", { method: "POST", body: JSON.stringify({ token }) });
```

Store tokens on `users.fcmTokens` with platform and `createdAt`; prune on `messaging/registration-token-not-registered`.

### 5.5 Send path

```
Engine → FCM HTTP v1
  ├─ private/digest: multicast to user tokens (max 500 per call)
  └─ public desk: topic `desk_{id}` (optional) or token multicast
```

Prefer token multicast for v1 so per-user preferences are respected. Topics are an optimization for very large desks.

**Payload**

```json
{
  "notification": {
    "title": "African Fintech · new brief",
    "body": "Three Lagos banks shipped the same API in eight days"
  },
  "data": {
    "briefId": "b_7c1",
    "deskId": "d_4k2",
    "url": "/b/b_7c1"
  }
}
```

Keep the payload small. The brief is fetched from the app.

---

## 6. PWA

### 6.1 Installability

| Requirement | Implementation |
|---|---|
| `manifest.webmanifest` | name, short_name, icons (192, 512, maskable), start_url, display standalone, theme_color, background_color |
| Service worker | Serwist (`@serwist/next`) or a hand-written worker |
| HTTPS | Required (localhost exempt) |
| Icons | 192×192, 512×512, maskable, apple-touch-icon |
| Splash | iOS uses a generated startup image; provide light/dark |

### 6.2 Manifest

```json
{
  "name": "Draft — your research desk",
  "short_name": "Draft",
  "description": "A desk that reads the internet for you, on schedule.",
  "start_url": "/inbox",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#faf8f4",
  "theme_color": "#faf8f4",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ],
  "shortcuts": [
    { "name": "Inbox", "url": "/inbox" },
    { "name": "New desk", "url": "/desks/new" }
  ]
}
```

### 6.3 Caching strategy

| Route | Strategy |
|---|---|
| App shell (`/inbox`, `/desks`) | Precache; network-first for data |
| Brief pages (`/b/*`) | Stale-while-revalidate, 7 days |
| Public desk pages (`/d/*`) | Stale-while-revalidate, 1 day |
| Images | Cache-first, 30 days |
| API/auth | Network-only |

**Offline UX**

- Show cached inbox and briefs.
- Banner: "Offline — showing your last synced briefs."
- Queue saves and reads; sync on reconnect.
- Never show a blank screen.

### 6.4 App badge

Use the Badging API where available:

```ts
if ("setAppBadge" in navigator) {
  navigator.setAppBadge(unreadCount);
}
```

Clear on inbox open. Fallback: no badge.

### 6.5 Share target (nice-to-have)

Register as a share target so a user can share a URL into a desk:

```json
"share_target": {
  "action": "/share",
  "method": "GET",
  "params": { "title": "title", "text": "text", "url": "url" }
}
```

Not v1. Mention for later.

### 6.6 Install prompt

- Capture `beforeinstallprompt`.
- Show a non-intrusive banner after the second visit or first saved brief.
- Never block the app.
- On iOS, show a custom "Add to Home Screen" hint with the share icon.

---

## 7. WhatsApp (phase 2)

WhatsApp is not an afterthought in many markets. In Nigeria, India, Brazil, and Indonesia it is the default communication layer.

### 7.1 Provider options

| Provider | Model | Trade-off |
|---|---|---|
| **Meta WhatsApp Cloud API** | Direct, per-conversation pricing | More setup, cheapest at scale |
| **Twilio** | Managed, familiar | Higher markup, fast to ship |
| **360dialog** | BSP, good for Africa/Europe | Good support, per-message pricing |
| **Gupshup / Infobip** | Regional BSPs | Varies |

### 7.2 Constraints

- Business-initiated messages require **approved templates**.
- Users must **opt in** explicitly.
- Pricing is per conversation (24-hour window), not per message.
- Media and long text are possible but costly; send a short summary + link.
- The phone number must be verified and the business approved.

### 7.3 Message template

```
Draft · African Fintech

Three Lagos banks shipped the same API in eight days.
What it means for anyone building payments.

6 min read · 9 sources
https://draft.example/b/b_7c1

Reply STOP to unsubscribe.
```

### 7.4 When to build it

After email and push are reliable, and only for regions where the data shows email open rates are low. Start with one country and one provider.

---

## 8. Preference model

### 8.1 Global

```
notificationPrefs:
  email: true
  push: false
  digest: daily        # instant | daily | weekly | off
  digestTime: "07:00"
  quietHours: { start: "21:00", end: "07:00" }
  deskOverrides: true
```

### 8.2 Per desk

`subscriptions/{uid}_{deskId}.channels`:

```
{
  email: true,
  push: false,
  inApp: true,
  frequency: "daily"   # instant | daily | weekly
}
```

### 8.3 Resolution order

```
per-desk preference > global preference > product default
```

### 8.4 Settings screen

| Section | Controls |
|---|---|
| Delivery | Email on/off, push on/off, digest mode, digest time |
| Quiet hours | Start/end, timezone |
| Desks | Per-desk channel toggles, pause, unsubscribe |
| Watchlists | Instant alerts, max 3/day |
| Account | Email, timezone, export, delete |

---

## 9. Delivery state machine

```
                 ┌──────────┐
                 │ PENDING  │
                 └────┬─────┘
                      │ attempt
          ┌───────────┼───────────┐
          ▼           ▼           ▼
      ┌───────┐   ┌───────┐   ┌────────┐
      │ SENT  │   │ FAILED│   │SKIPPED │
      └───┬───┘   └───┬───┘   └────────┘
          │           │ retry (max 3)
          ▼           └──────────▶ PENDING
      ┌───────────┐
      │ DELIVERED │  (webhook)
      └─────┬─────┘
            │
      ┌─────▼─────┐
      │  OPENED   │  (click / in-app read)
      └───────────┘
```

Rules:

- `sent` means the provider accepted it; `delivered` comes from a webhook (email) or is assumed for push.
- `bounced` and `complained` are terminal; suppress the address.
- `skipped` means the user preference or quiet hours prevented it; no retry.
- Retries use exponential backoff: 1 min, 5 min, 30 min.
- Every delivery is idempotent on `{briefId}_{uid}_{channel}`.

---

## 10. Analytics events

Keep the event list small and consistent.

| Event | Properties | Used for |
|---|---|---|
| `brief_viewed` | briefId, deskId, source (email/push/inapp) | WBR, engagement |
| `brief_read_50` | briefId, seconds | Quality |
| `source_clicked` | briefId, sid, publisher | Source quality |
| `brief_saved` | briefId, deskId | Ranking |
| `feedback_given` | briefId, rating | Quality |
| `desk_created` | deskId, preset, visibility | Activation |
| `desk_run_started` | deskId, trigger | Ops |
| `desk_run_finished` | deskId, status, durationMs, cost | Ops |
| `subscribe` | deskId, source | Growth |
| `unsubscribe` | deskId, reason | Churn |
| `push_permission` | granted, platform | Channel health |
| `pwa_installed` | platform | PWA health |
| `email_clicked` | deliveryId, briefId | Email |
| `email_unsubscribed` | deskId, reason | Compliance |

Never send brief content or PII to analytics.

---

## 11. Testing checklist

### Email
- [ ] SPF/DKIM/DMARC pass (mail-tester score > 9/10).
- [ ] Renders in Gmail, Outlook, Apple Mail, mobile.
- [ ] Plain-text alternative exists.
- [ ] Unsubscribe works without login, one click.
- [ ] Bounces and complaints suppress.
- [ ] Preheader is correct.
- [ ] Links carry UTM tags and resolve.

### Push
- [ ] Permission requested after value.
- [ ] Token registered and stored.
- [ ] Background notification opens the correct brief.
- [ ] Duplicate tags replace, not stack.
- [ ] Invalid tokens are pruned.
- [ ] Quiet hours respected.
- [ ] iOS install flow documented.

### PWA
- [ ] Lighthouse PWA installable.
- [ ] Offline shell works.
- [ ] Icons and splash render.
- [ ] App badge updates.
- [ ] Update flow prompts on new version.
- [ ] No stale auth state.

### Inbox
- [ ] Realtime listener updates without refresh.
- [ ] Unread count matches.
- [ ] Mark read is idempotent.
- [ ] Pagination works.
- [ ] Empty/skipped/failed states render.
- [ ] Offline banner appears.

---

## Open questions

| # | Question | Default |
|---|---|---|
| N1 | Email provider: Resend or Loops? | Resend |
| N2 | Open tracking pixel? | No for v1; rely on clicks and in-app reads |
| N3 | Push default on or off? | Off; ask after first brief |
| N4 | Digest time default? | 07:00 local |
| N5 | WhatsApp provider? | Meta Cloud API via a BSP; decide at phase 2 |
| N6 | PWA framework: Serwist or hand-written? | Serwist |
| N7 | Do we support multiple email addresses per user? | No |
