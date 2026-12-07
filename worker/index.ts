import "./env";
import { createServer } from "node:http";
import { emailProvider } from "../shared/email";
import { requireEnv } from "../shared/email/types";
import { col } from "../shared/store";
import { executeRun } from "./engine/run";
import { claimRuns, recoverStaleRuns, scheduleDueDesks, sendQueuedEmails } from "./jobs";

const POLL_MS = Number(process.env.WORKER_POLL_MS ?? 15_000);
const CONCURRENCY = Number(process.env.WORKER_CONCURRENCY ?? 2);
const PORT = Number(process.env.PORT ?? 8787);

const active = new Set<Promise<void>>();
let stopping = false;
let lastTickAt = Date.now();
let sending = false;

async function guard(label: string, task: () => Promise<void>) {
  try {
    await task();
  } catch (error) {
    console.error(`${label} failed:`, error instanceof Error ? error.message : error);
  }
}

async function tick() {
  await guard("heartbeat", async () => {
    await col.system().doc("worker").set({ lastSeenAt: new Date().toISOString(), active: active.size });
  });
  await guard("recover", recoverStaleRuns);
  await guard("schedule", scheduleDueDesks);
  await guard("claim", async () => {
    for (const run of await claimRuns(CONCURRENCY - active.size)) {
      const task: Promise<void> = executeRun(run).finally(() => active.delete(task));
      active.add(task);
    }
  });
  if (!sending) {
    sending = true;
    void guard("email", sendQueuedEmails).finally(() => (sending = false));
  }
  lastTickAt = Date.now();
}

async function main() {
  // Fail fast on missing configuration instead of failing every run later.
  for (const name of ["APP_SECRET", "LLM_API_KEY", "LLM_MODEL", "SEARCH_API_KEY", "EMAIL_FROM", "NEXT_PUBLIC_SITE_URL"]) {
    requireEnv(name);
  }
  try {
    await emailProvider().verify();
    console.log(`email provider ready: ${emailProvider().name}`);
  } catch (error) {
    console.error("email provider check failed (emails will retry):", error instanceof Error ? error.message : error);
  }

  // Health endpoint for uptime monitors. The worker accepts no commands over HTTP.
  const server = createServer((req, res) => {
    const healthy = Date.now() - lastTickAt < Math.max(POLL_MS * 4, 120_000);
    res.writeHead(req.url === "/health" ? (healthy ? 200 : 503) : 404, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: healthy ? "ok" : "stalled", activeRuns: active.size }));
  });
  server.listen(PORT);

  const shutdown = () => {
    stopping = true;
    console.log("shutting down after active runs finish");
    server.close();
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);

  console.log(`draft worker started (poll ${POLL_MS}ms, concurrency ${CONCURRENCY})`);
  while (!stopping) {
    await tick();
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
  await Promise.allSettled(active);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
