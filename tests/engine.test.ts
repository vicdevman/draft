import assert from "node:assert/strict";
import { test } from "node:test";
import { applyAudit, draftSchema, validCitations } from "../worker/engine/brief";
import { canonicalUrl, selectEvidence } from "../worker/engine/evidence";
import { extractJson } from "../worker/engine/llm";
import { createUnsubscribeToken, readUnsubscribeToken } from "../shared/tokens";

const item = (sourceIds: string[]) => ({ heading: "Heading", body: "A body that is long enough [S1].", whyItMatters: "Because.", sourceIds });

test("items without a real citation are cut", () => {
  const result = validCitations([item(["S1", "S9"]), item(["S9"]), item([])], [{ sid: "S1" }]);
  assert.equal(result.length, 1);
  assert.deepEqual(result[0].sourceIds, ["S1"]);
  assert.equal(result[0].body, "A body that is long enough.");
});

test("anything the auditor did not clear is cut", () => {
  const draft = draftSchema.parse({ items: [item(["S1"]), item(["S1"]), item(["S1"])] });
  const kept = applyAudit(draft, {
    title: "t", dek: "d", whatChanged: "w",
    items: [{ index: 0, verdict: "keep" }, { index: 1, verdict: "drop" }],
  });
  assert.equal(kept.length, 1);
});

test("evidence is deduplicated, filtered and limited per publisher", () => {
  const candidate = (url: string, title: string) => ({ url, title, content: "x".repeat(300), publishedAt: null, score: 1 });
  const picked = selectEvidence(
    [
      candidate("https://www.a.com/1?utm_source=x", "one"),
      candidate("https://a.com/1", "one again"),
      candidate("https://a.com/2", "two"),
      candidate("https://a.com/3", "three"),
      candidate("https://a.com/4", "four"),
      candidate("https://b.com/old", "already covered"),
      candidate("javascript:alert(1)", "bad"),
    ],
    new Set([canonicalUrl("https://b.com/old")!]),
    10,
  );
  assert.deepEqual(picked.map((e) => e.sid), ["S1", "S2", "S3"]);
  assert.ok(picked.every((e) => e.publisher === "a.com"));
});

test("JSON is recovered from chatty model output", () => {
  assert.deepEqual(extractJson('Sure!\n```json\n{"a":1}\n```'), { a: 1 });
});

test("unsubscribe tokens cannot be forged", () => {
  process.env.APP_SECRET = "test-secret-test-secret";
  const token = createUnsubscribeToken("u1", "all");
  assert.deepEqual(readUnsubscribeToken(token), { userId: "u1", scope: "all" });
  const forged = Buffer.from(JSON.stringify(["u2", "all"])).toString("base64url") + "." + token.split(".")[1];
  assert.equal(readUnsubscribeToken(forged), null);
});
