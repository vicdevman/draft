/**
 * The pipeline contract shared by the web app and the engine.
 * Stages are deliberately granular: each one can fail, be retried,
 * or be skipped without losing the whole run.
 */
export const PIPELINE_STAGES = [
  "load-context",
  "scout",
  "normalize",
  "rank",
  "gate-candidates",
  "harvest",
  "gate-evidence",
  "synthesize",
  "verify",
  "compose",
  "persist",
  "publish",
  "fan-out",
  "learn",
] as const;

export type PipelineStage = (typeof PIPELINE_STAGES)[number];

export type RunTrigger = "schedule" | "manual" | "first" | "retry" | "preview";

export interface RunInput {
  deskId: string;
  /** Idempotency key: deskId + scheduled slot, e.g. 2026-11-17T07:00:00Z */
  slot: string;
  trigger: RunTrigger;
}

export interface StageTrace {
  stage: PipelineStage;
  status: "pending" | "ok" | "skipped" | "failed";
  ms?: number;
  note?: string;
}

export interface RunResult {
  status: "ready" | "skipped" | "failed" | "not_implemented";
  deskId: string;
  slot: string;
  briefId?: string;
  reason?: string;
  stages: StageTrace[];
}
