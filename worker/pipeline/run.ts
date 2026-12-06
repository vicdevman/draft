import { PIPELINE_STAGES, type RunInput, type RunResult } from "./types";

/**
 * Skeleton entry point for one desk run.
 *
 * This intentionally does NOT write a brief or mark a run successful.
 * The stages below map 1:1 to docs/06-agent-workflow.md. Implement them
 * in order, behind the gates, before enabling scheduled runs.
 */
export async function runDesk(input: RunInput): Promise<RunResult> {
  return {
    status: "not_implemented",
    deskId: input.deskId,
    slot: input.slot,
    reason:
      "Engine skeleton: pipeline stages are not implemented. See docs/06-agent-workflow.md.",
    stages: PIPELINE_STAGES.map((stage) => ({ stage, status: "pending" as const })),
  };
}
