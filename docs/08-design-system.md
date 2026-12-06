# 08 · Design System

> **Status: provisional.** The visual design guide is still coming. This document defines the contract the guide will fill in, the principles that should survive any visual direction, and the tokens that let us reskin without touching components.

---

## 1. What the design has to make you feel

Draft is a **quiet, intelligent desk**. Not a dashboard. Not a social app. Not a chatbot.

| Feeling | Design consequence |
|---|---|
| **Calm** | Generous whitespace, few competing actions, no red badges screaming |
| **Credible** | Editorial typography, visible sources, no hype copy |
| **Personal** | Warm surfaces, first-person language, a sense of a desk rather than a database |
| **Fast** | Instant navigation, optimistic updates, skeletons that match layout |
| **Finite** | No infinite scroll, no autoplay, no engagement traps |
| **Alive** | Subtle motion when a brief arrives; a quiet pulse on the run indicator |

The reference points are closer to **a well-made newspaper**, **a Field Notes notebook**, and **Linear's restraint** than to a typical AI SaaS dashboard.

---

## 2. What we need from the design guide

When the guide arrives, it should answer:

- [ ] Color palette: background, surface, ink, muted, border, accent, success, warning, danger; light and dark.
- [ ] Typography: display, heading, body, UI, mono; font families, sizes, weights, line heights, tracking.
- [ ] Spacing scale and radius scale.
- [ ] Elevation/shadow rules (or "flat with borders").
- [ ] Icon style and stroke weight.
- [ ] Logo, wordmark, favicon, app icon, OG template.
- [ ] Photography/illustration direction (or none).
- [ ] Motion principles and durations.
- [ ] Email template styling.
- [ ] Dark mode behavior.
- [ ] Accessibility contrast targets.
- [ ] Component examples: buttons, inputs, cards, chips, tabs, dialogs, empty states.

**Until then:** use the provisional tokens below. Every color and radius must come from a token, never a hardcoded value. The reskin should be a token swap, not a component rewrite.

---

## 3. Design principles

### 3.1 Content first, chrome last
The brief is the interface. Navigation, filters, and controls should recede. On the reader, the only visible chrome is the desk name, the issue number, and the actions.

### 3.2 One primary action per screen
- Inbox: read the next brief.
- Desk studio: save changes.
- Public desk: subscribe.
- Onboarding: build my desk.

Everything else is secondary.

### 3.3 Show the seams
- Source count on every brief.
- "Why it matters" after every item.
- "What we skipped" when relevant.
- Run status and skip reasons in the studio.

Trust is a visual system, not a footer link.

### 3.4 Finite by default
- No infinite scroll.
- No autoplay.
- No "recommended for you" carousel.
- A brief ends. The inbox has a bottom. The user can leave.

### 3.5 Quiet motion
Motion confirms an action or reveals a relationship. It never decorates.

### 3.6 Dense where it helps, airy where it matters
- Desk studio settings can be compact.
- The brief reader must breathe.
- Tables and run inspectors can be dense.
- Marketing pages should feel editorial, not like a dashboard.

---

## 4. Token contract

All tokens are CSS custom properties in `app/globals.css`, exposed to Tailwind 4 via `@theme inline`. Components use semantic names, never raw colors.

### 4.1 Provisional palette

Warm paper + ink + a single vermilion accent. This is a placeholder, chosen to prove the editorial direction; the design guide can replace it.

```css
:root {
  /* Surfaces */
  --background: oklch(0.985 0.006 85);      /* warm paper */
  --surface: oklch(0.998 0.002 85);         /* cards */
  --surface-sunken: oklch(0.965 0.008 85);  /* wells, code */
  --overlay: oklch(0.18 0.01 60 / 0.32);

  /* Ink */
  --foreground: oklch(0.22 0.012 60);       /* near-black warm */
  --muted-foreground: oklch(0.50 0.012 60);
  --faint-foreground: oklch(0.66 0.010 60);

  /* Lines */
  --border: oklch(0.90 0.008 80);
  --border-strong: oklch(0.82 0.010 80);

  /* Accent — signal */
  --primary: oklch(0.55 0.17 35);           /* vermilion */
  --primary-foreground: oklch(0.99 0.002 85);
  --primary-soft: oklch(0.95 0.04 40);

  /* Semantic */
  --success: oklch(0.55 0.12 150);
  --warning: oklch(0.70 0.14 75);
  --danger: oklch(0.55 0.20 27);
  --info: oklch(0.55 0.10 240);

  /* Radius */
  --radius: 0.75rem;

  /* Typography */
  --font-sans: var(--font-geist-sans);
  --font-serif: var(--font-instrument-serif);
  --font-mono: var(--font-geist-mono);
}
```

Dark mode is a token swap under `.dark`:

```css
.dark {
  --background: oklch(0.16 0.008 60);
  --surface: oklch(0.20 0.008 60);
  --surface-sunken: oklch(0.14 0.008 60);
  --foreground: oklch(0.95 0.006 85);
  --muted-foreground: oklch(0.72 0.008 80);
  --border: oklch(1 0 0 / 10%);
  --primary: oklch(0.70 0.14 40);
  --primary-foreground: oklch(0.18 0.01 60);
}
```

### 4.2 Token naming

| Group | Examples | Use |
|---|---|---|
| `--background` | page | Body |
| `--surface*` | card, sunken | Elevated or inset areas |
| `--foreground` | ink | Primary text |
| `--muted-foreground` | secondary | Metadata, helper text |
| `--border*` | line | Dividers, inputs |
| `--primary*` | accent | One action, active state |
| `--success/warning/danger` | status | Chips, inline alerts |
| `--radius*` | shape | Consistent rounding |
| `--font-*` | type | Editorial vs UI |

**Rule:** a component may not use a raw `oklch()` or hex value. If a needed token is missing, add it to the contract first.

### 4.3 Semantic aliases

Use these class names in components:

```
bg-background  bg-surface  bg-surface-sunken
text-foreground  text-muted-foreground
border-border  border-border-strong
bg-primary  text-primary-foreground
```

---

## 5. Typography

### 5.1 Families

| Role | Family | Why |
|---|---|---|
| **Display / editorial** | Instrument Serif (or guide's serif) | Gives the brief a publication feel |
| **UI / body** | Geist Sans (or guide's sans) | Clean, legible, modern |
| **Mono / data** | Geist Mono | Run inspectors, source ids, code |

### 5.2 Scale

| Token | Size / line | Use |
|---|---|---|
| `display-xl` | 56/58 | Marketing hero |
| `display` | 40/44 | Page title, public desk |
| `title` | 28/34 | Brief title |
| `heading` | 20/28 | Section heading |
| `subhead` | 16/24 | Item heading |
| `body` | 16/26 | Reader body |
| `body-sm` | 14/22 | UI, metadata |
| `caption` | 12/16 | Labels, chips |
| `mono` | 13/20 | Data |

**Reader measure:** 62–72 characters per line. Never full-width prose.

**Heading rules**

- Brief title uses the serif, tight tracking, sentence case.
- Section headings use the serif at `heading` or the sans at small caps.
- UI headings use the sans, semibold.
- No all-caps except small labels and chips.

### 5.3 Reading experience

```css
.brief-prose {
  max-width: 68ch;
  font-size: 1.0625rem;
  line-height: 1.75;
  hanging-punctuation: first;
}
.brief-prose p + p { margin-top: 1.25em; }
.brief-prose a { text-decoration: underline; text-underline-offset: 3px; }
```

---

## 6. Layout

### 6.1 App shell

```
┌────────────┬──────────────────────────────────────────────────┐
│            │  Top bar: breadcrumb · search · notifications    │
│  Rail      ├──────────────────────────────────────────────────┤
│  240px     │                                                  │
│            │  Main content                                    │
│  Inbox     │  max-width 1120px, 32px gutters                  │
│  Desks     │                                                  │
│  Discover  │                                                  │
│  Saved     │                                                  │
│            │                                                  │
│  ────────  │                                                  │
│  Settings  │                                                  │
│  Avatar    │                                                  │
└────────────┴──────────────────────────────────────────────────┘
```

| Breakpoint | Behavior |
|---|---|
| `≥1280` | Rail 240px + content |
| `1024–1279` | Rail 72px icon-only + content |
| `768–1023` | Collapsible drawer, top bar with menu |
| `<768` | Bottom tab bar (Inbox, Desks, Discover, Settings), content full width |

**Mobile** is not a shrunken desktop. The reader must be thumb-friendly, and the inbox should feel like a messaging app: one card per brief, large tap targets.

### 6.2 Brief reader

```
┌──────────────────────────────────────────────────────────────┐
│  ← Back to inbox                          Save   Share   ⋯  │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  AFRICAN FINTECH · ISSUE #24                                 │
│                                                              │
│  Three Lagos banks shipped the same API in eight days        │
│  What the convergence means for anyone building payments.    │
│                                                              │
│  By Tunde A. · 17 Nov · 6 min · 9 sources                    │
│                                                              │
│  ─────────────────────────────────────────────────────────   │
│                                                              │
│  WHAT CHANGED                                                │
│  [2–3 sentences]                                             │
│                                                              │
│  1. The convergence nobody announced                         │
│     [body with inline citations]                             │
│     → Why it matters: ...                                    │
│     → Watch: ...                                             │
│                                                              │
│  ...                                                         │
│                                                              │
│  THE PATTERN                                                 │
│  [analysis]                                                  │
│                                                              │
│  WHAT WE SKIPPED                                             │
│  [optional]                                                  │
│                                                              │
│  SOURCES                                                     │
│  [list, expandable]                                          │
│                                                              │
│  Was this useful?  [Yes] [Sort of] [No]                      │
└──────────────────────────────────────────────────────────────┘
```

Desktop adds a **sources rail** on the right (280px), sticky, with each source's title, publisher, and date. On mobile, sources collapse into an accordion at the end.

### 6.3 Desk card

```
┌──────────────────────────────────────┐
│  AFRICAN FINTECH            ● ACTIVE │
│  What changed in African payments... │
│                                      │
│  Weekly · Mondays 07:00              │
│  Next run in 2 days                  │
│  ──────────────────────────────────  │
│  1,240 subscribers · 24 briefs       │
│  [ Open studio ]                     │
└──────────────────────────────────────┘
```

Equal height, three across on desktop, one on mobile.

### 6.4 Grid

- 12-column grid, 24px gutter, max 1280px marketing / 1120px app.
- Cards use 1px borders, not shadows, by default.
- Radius: `--radius` 12px for cards, 8px for inputs, full for chips.
- Vertical rhythm: 4px base; 8/12/16/24/32/48/64.

---

## 7. Components

### 7.1 Inventory

| Component | Variants | Notes |
|---|---|---|
| `Button` | primary, secondary, ghost, danger; sm/md/lg | One primary per screen |
| `IconButton` | ghost, outline | 40×40 target |
| `Input` / `Textarea` | default, error, disabled | Label above, helper below |
| `Select` | default | Native on mobile |
| `Chip` | topic, status, filter, removable | Used heavily |
| `Card` | desk, brief, setting | Border, no heavy shadow |
| `Badge` | draft, live, skipped, failed | Dot + label |
| `Tabs` | underline | Studio sections |
| `Dialog` | confirm, form | Focus trap |
| `Sheet` | mobile drawer | Bottom sheet on mobile |
| `Toast` | success, error, info | Bottom center, 4s |
| `Skeleton` | card, row, reader | Matches layout |
| `EmptyState` | illustration, copy, action | Every list |
| `RunTimeline` | compact, expanded | Steps, durations, cost |
| `SourceList` | inline, rail, accordion | Publisher + date |
| `BriefItem` | reader, email, preview | Same content, different layout |
| `Citation` | superscript, inline | `[S3]` → linked |
| `Progress` | run progress, onboarding | Indeterminate for runs |
| `Avatar` | user, desk | Fallback initials |
| `CommandMenu` | global | `⌘K` navigation |

### 7.2 States

Every component needs: default, hover, focus-visible, active, disabled, loading, error, empty.

**Focus:** 2px ring, `--ring`, offset 2px. Never remove focus outlines.

**Disabled:** 40% opacity + `cursor-not-allowed`. Do not rely on color alone.

### 7.3 Status chips

| Status | Color | Copy |
|---|---|---|
| Active | success dot | `Active` |
| Paused | muted dot | `Paused` |
| Draft | warning dot | `Draft` |
| In review | info dot | `In review` |
| Published | primary dot | `Live` |
| Skipped | faint dot | `Quiet` |
| Failed | danger dot | `Failed` |

Status is a chip, not a full-color background. The brief content stays legible.

---

## 8. Content and microcopy

### 8.1 Voice

- **Calm and specific.** "Your desk runs at 07:00 tomorrow." Not "Awesome! You're all set 🚀".
- **First person for the product, second person for the user.** "We found 14 signals." "Your desk."
- **No hype.** No "revolutionary", "supercharge", "unlock".
- **Honest about limits.** "Only 2 independent sources could be read."
- **Short.** If a sentence can lose a word, lose it.

### 8.2 Copy patterns

| Situation | Copy |
|---|---|
| Empty inbox | "No briefs yet. Your first run is at 07:00 tomorrow. [Run now]" |
| Skipped run | "Quiet today. Nothing cleared the bar. [See what we found]" |
| Failed run | "This run failed: source timeout. [Retry]" |
| Loading | "Reading 9 sources…" (specific, not "Loading…") |
| Success | "Desk saved. Next run Monday 07:00." |
| Destructive | "Delete this desk? Its briefs will be removed. This cannot be undone." |
| Subscribe | "Subscribe — it's free." |
| Unsubscribe | "Pause for 30 days" before "Unsubscribe" |

### 8.3 Numbers and dates

- Dates: `17 Nov 2026` in UI, `17 November 2026` in prose.
- Relative: "2 days ago" under 7 days; absolute after.
- Counts: `1,240 subscribers`, `9 sources`.
- Reading time: `6 min read`.
- Never show raw timestamps or ISO strings.

---

## 9. Motion

| Interaction | Motion |
|---|---|
| Page transition | 150ms fade + 4px rise |
| Brief arrival | 250ms fade + 8px rise; one subtle highlight |
| Card hover | 120ms border-color + 2px lift |
| Dialog | 180ms scale 0.98→1 + fade |
| Toast | 200ms slide up |
| Run progress | Indeterminate pulse, no spinner if possible |
| Reduce motion | Respect `prefers-reduced-motion`; no transforms, instant states |

**Rule:** no motion longer than 300ms. No parallax. No auto-playing animation.

---

## 10. Accessibility

| Requirement | Target |
|---|---|
| Contrast | WCAG AA (4.5:1 body, 3:1 large) |
| Focus | Visible ring on every interactive element |
| Keyboard | All actions reachable; `Esc` closes dialogs; `⌘K` menu |
| Screen readers | Semantic headings, landmarks, labels, live regions for run status |
| Touch targets | ≥44×44px on mobile |
| Motion | Respect reduced motion |
| Color | Never the only signal; pair with text/icon |
| Forms | Label + description + error, linked with `aria-describedby` |
| Reader | `lang`, `article`, `time`, `blockquote`, `cite` |
| Video/audio | Captions/transcripts if added |

**Testing:** axe DevTools on every screen; manual keyboard pass; VoiceOver/TalkBack spot check.

---

## 11. Email design

Email is a channel of the design system, not a separate brand.

| Rule | Value |
|---|---|
| Width | 600px |
| Background | `--background` |
| Body font | system sans stack |
| Headline font | system serif stack (Georgia) |
| Accent | `--primary` for links only |
| Buttons | Solid primary, 44px height, 12px radius |
| Images | Optional; never required to understand |
| Dark mode | `prefers-color-scheme` where supported |
| Footer | Unsubscribe, preferences, address, AI disclosure |

No web fonts in email. No background images. No complex layouts. Test in Gmail, Outlook, Apple Mail.

---

## 12. Do / don't

| Do | Don't |
|---|---|
| Let the brief title be the largest thing | Put the desk name above the title in equal weight |
| Show sources and reading time | Hide provenance in a footer |
| Use one accent for one action | Use accent for decoration |
| Use borders and spacing for hierarchy | Stack shadows |
| Design the empty and skipped states | Leave them as blank screens |
| Write specific loading copy | Use a generic spinner |
| Make the reader finite | Add infinite scroll |
| Use sentence case | SHOUT IN ALL CAPS |
| Respect reduced motion | Animate everything |

---

## 13. Reskin checklist (when the guide lands)

1. Replace the token block in `app/globals.css`.
2. Update font imports in `app/layout.tsx`.
3. Check contrast in light and dark.
4. Replace the logo, favicon, app icons, and OG template.
5. Update email tokens in `emails/theme.ts`.
6. Run a visual pass on: landing, inbox, brief reader, desk studio, public desk, settings, empty/skipped/failed states.
7. Run axe on every screen.
8. Verify mobile bottom nav and reader measure.
9. Update this document with the final values.
10. Delete provisional values; no dead tokens.

---

## Open questions

| # | Question | Default |
|---|---|---|
| S1 | Serif or all-sans? | Serif for brief titles; sans for UI |
| S2 | Light-first or dark-first? | Light-first, warm paper |
| S3 | Accent color? | Vermilion `oklch(0.55 0.17 35)` |
| S4 | Icon set? | Lucide |
| S5 | Illustration? | None in v1; typography and data only |
| S6 | Dark mode at launch? | Yes, token swap only |
| S7 | Brand wordmark? | Lowercase `draft` with a small mark |
