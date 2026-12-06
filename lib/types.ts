export type DeskVisibility = "private" | "public";
export type DeskStatus = "draft" | "active" | "paused" | "archived";
export type BriefStatus = "published" | "in_review" | "archived";
export type RunStatus = "ready" | "skipped" | "failed" | "running";
export type Channel = "inApp" | "email" | "push";

export interface Curator {
  name: string;
  initials: string;
  role: string;
  bio: string;
}

export interface Desk {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  intent: string;
  visibility: DeskVisibility;
  status: DeskStatus;
  cadenceLabel: string;
  cadenceShort: string;
  nextRunLabel: string;
  subscribers: number;
  briefCount: number;
  topics: string[];
  sourceDomains: string[];
  curator: Curator;
  channels: Channel[];
  lastRun: string;
  isSample?: boolean;
}

export interface Source {
  sid: string;
  title: string;
  publisher: string;
  publishedAt: string;
  url: string;
}

export interface BriefItem {
  id: string;
  heading: string;
  body: string;
  whyItMatters: string;
  watch?: string;
  sourceIds: string[];
}

export interface SkippedSignal {
  title: string;
  reason: string;
}

export interface Brief {
  id: string;
  deskId: string;
  issueNumber: number;
  title: string;
  dek: string;
  whatChanged: string;
  items: BriefItem[];
  pattern?: string;
  skipped?: SkippedSignal[];
  sources: Source[];
  readingTimeMin: number;
  publishedAt: string;
  publishedLabel: string;
  status: BriefStatus;
  visibility: DeskVisibility;
  curatorNote?: string;
  isSample?: boolean;
}

export interface Run {
  id: string;
  deskId: string;
  status: RunStatus;
  trigger: "schedule" | "manual" | "first";
  startedLabel: string;
  durationLabel: string;
  summary: string;
  sourceCount: number;
  costLabel: string;
  skipReason?: string;
}
