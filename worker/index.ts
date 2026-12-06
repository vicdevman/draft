import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { runDesk } from "./pipeline/run";
import { PIPELINE_STAGES, type RunInput } from "./pipeline/types";

const PORT = Number(process.env.PORT ?? 8787);
const SECRET = process.env.ENGINE_SHARED_SECRET;
const VERSION = "0.1.0";

function send(res: ServerResponse, status: number, body: unknown) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(payload),
    "cache-control": "no-store",
  });
  res.end(payload);
}

function authorized(req: IncomingMessage): boolean {
  if (!SECRET) return true; // local development only
  const secretHeader = req.headers["x-engine-secret"];
  const bearer = req.headers.authorization;
  return secretHeader === SECRET || bearer === `Bearer ${SECRET}`;
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let bytes = 0;

  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    bytes += buffer.byteLength;
    if (bytes > 1024 * 1024) throw new Error("payload_too_large");
    chunks.push(buffer);
  }

  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function isRunInput(value: unknown): value is RunInput {
  if (!value || typeof value !== "object") return false;
  const input = value as Record<string, unknown>;
  return (
    typeof input.deskId === "string" &&
    input.deskId.length > 0 &&
    typeof input.slot === "string" &&
    input.slot.length > 0 &&
    ["schedule", "manual", "first", "retry", "preview"].includes(String(input.trigger))
  );
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);

  try {
    if (req.method === "GET" && url.pathname === "/health") {
      send(res, 200, {
        status: "ok",
        service: "draft-engine",
        version: VERSION,
        pipeline: "skeleton",
        stages: PIPELINE_STAGES.length,
        uptimeSeconds: Math.round(process.uptime()),
      });
      return;
    }

    if (!url.pathname.startsWith("/internal/")) {
      send(res, 404, { error: "not_found" });
      return;
    }

    if (req.method !== "POST") {
      send(res, 405, { error: "method_not_allowed" });
      return;
    }

    if (!authorized(req)) {
      send(res, 401, { error: "unauthorized" });
      return;
    }

    if (url.pathname === "/internal/run") {
      const body = await readJson(req);
      if (!isRunInput(body)) {
        send(res, 400, {
          error: "invalid_run_input",
          expected: { deskId: "string", slot: "ISO-8601", trigger: "schedule|manual|first|retry|preview" },
        });
        return;
      }

      const result = await runDesk(body);
      send(res, 501, { accepted: false, mode: "skeleton", result });
      return;
    }

    if (
      url.pathname === "/internal/tick" ||
      url.pathname === "/internal/fanout" ||
      url.pathname === "/internal/deliver"
    ) {
      await readJson(req).catch(() => ({}));
      send(res, 202, {
        accepted: true,
        mode: "skeleton",
        route: url.pathname,
        message:
          "Contract accepted. Persistence, queueing and provider calls are not implemented yet.",
      });
      return;
    }

    send(res, 404, { error: "unknown_internal_route" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown_error";
    if (message === "payload_too_large") {
      send(res, 413, { error: "payload_too_large" });
      return;
    }
    console.error("engine_error", { path: url.pathname, message });
    send(res, 500, { error: "internal_error" });
  }
});

server.listen(PORT, () => {
  console.log(`draft-engine listening on :${PORT}`);
  if (!SECRET) {
    console.warn(
      "ENGINE_SHARED_SECRET is not set. /internal/* is open — acceptable locally, never in production.",
    );
  }
});

function shutdown(signal: string) {
  console.log(`draft-engine shutting down (${signal})`);
  server.close(() => process.exit(0));
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
