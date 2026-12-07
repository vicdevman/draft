/** Domain types shared by the web app and the worker. All timestamps are ISO-8601 UTC strings. */

export type DeskVisibility = "private" | "public";
export type DeskStatus = "active" | "paused" | "archived";
export type Cadence = "daily" | "weekdays" | "weekly";
export type Depth = "quick" | "standard" | "deep";
export type Voice = "wire" | "analyst" | "executive";
export type BriefStatus = "published" | "in_review" | "rejected";
export type RunStatus = "queued" | "running" | "ready" | "skipped" | "failed";
export type RunTrigger = "first" | "manual" | "schedule";
export type FeedbackRating = "useful" | "partial" | "not_useful";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  timezone: string;
  emailEnabled: boolean;
  createdAt: string;
}

export interface Desk {
  id: string;
  slug: string;
  ownerId: string;
  ownerName: string;
  title: string;
  intent: string;
  topics: string[];
  includeDomains: string[];
  excludeDomains: string[];
  cadence: Cadence;
  /** Local delivery time, HH:mm */
  time: string;
  timezone: string;
  depth: Depth;
  voice: Voice;
  minSources: number;
  visibility: DeskVisibility;
  reviewBeforePublish: boolean;
  emailOwner: boolean;
  status: DeskStatus;
  nextRunAt: string | null;
  issueCount: number;
  subscriberCount: number;
  lastRunAt: string | null;
  lastRunStatus: RunStatus | null;
  createdAt: string;
  updatedAt: string;
}

export interface Source {
  sid: string;
  title: string;
  publisher: string;
  publishedAt: string | null;
  url: string;
}

export interface BriefItem {
  heading: string;
  body: string;
  whyItMatters: string;
  watch: string | null;
  sourceIds: string[];
}

export interface Brief {
  id: string;
  deskId: string;
  ownerId: string;
  runId: string;
  deskTitle: string;
  deskSlug: string;
  curatorName: string;
  issueNumber: number;
  title: string;
  dek: string;
  whatChanged: string;
  items: BriefItem[];
  pattern: string | null;
  sources: Source[];
  readingTimeMin: number;
  status: BriefStatus;
  createdAt: string;
  publishedAt: string | null;
}

export interface Run {
  id: string;
  deskId: string;
  ownerId: string;
  trigger: RunTrigger;
  status: RunStatus;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
  /** Human-readable outcome: skip reason, failure message or summary. */
  note: string | null;
  briefId: string | null;
  candidateCount: number;
  sourceCount: number;
  tokens: number;
}

export interface InboxEntry {
  briefId: string;
  deskId: string;
  publishedAt: string;
  readAt: string | null;
  savedAt: string | null;
}

export interface Subscription {
  id: string;
  userId: string;
  deskId: string;
  email: boolean;
  createdAt: string;
}

export interface OutboxEmail {
  id: string;
  userId: string;
  briefId: string;
  deskId: string;
  kind: "brief" | "review";
  status: "pending" | "sending" | "sent" | "failed" | "cancelled";
  attempts: number;
  nextAttemptAt: string;
  createdAt: string;
  sentAt: string | null;
  error: string | null;
}

export interface FeedbackEntry {
  id: string;
  userId: string;
  userEmail: string;
  kind: "brief" | "app";
  briefId: string | null;
  rating: FeedbackRating | null;
  comment: string;
  page: string | null;
  createdAt: string;
}
