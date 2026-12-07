import { db } from "../../shared/firebase-admin";
import { deliverBrief, requestReview } from "../../shared/publish";
import { col, fromDoc, list } from "../../shared/store";
import type { Brief, Desk, Run } from "../../shared/types";
import { applyAudit, auditPrompt, auditSchema, draftSchema, ITEM_LIMITS, planPrompt, planSchema, validCitations, writePrompt } from "./brief";
import { canonicalUrl, domainCount, selectEvidence } from "./evidence";
import { completeJson, type Usage } from "./llm";
import { searchProvider } from "./search";

interface Outcome {
  status: "ready" | "skipped";
  note: string;
  briefId: string | null;
  candidateCount: number;
  sourceCount: number;
}

const LOOKBACK_DAYS = { daily: 3, weekdays: 4, weekly: 9 } as const;

async function previouslyCited(deskId: string): Promise<Set<string>> {
  const recent = await list<Brief>(
    col.briefs().where("deskId", "==", deskId).orderBy("createdAt", "desc").limit(20),
  );
  return new Set(
    recent
      .filter((brief) => brief.status !== "rejected")
      .flatMap((brief) => brief.sources.map((source) => canonicalUrl(source.url) ?? source.url)),
  );
}

async function research(desk: Desk, run: Run, usage: Usage): Promise<Outcome> {
  const plan = await completeJson({ role: "write", ...planPrompt(desk), schema: planSchema, usage });
  const search = searchProvider();
  const results = await Promise.allSettled(
    plan.queries.slice(0, 4).map((query) =>
      search.search({
        query,
        days: LOOKBACK_DAYS[desk.cadence],
        includeDomains: desk.includeDomains,
        excludeDomains: desk.excludeDomains,
      }),
    ),
  );
  const failures = results.filter((result) => result.status === "rejected");
  if (failures.length === results.length) throw failures[0].reason;

  const candidates = results.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
  const [, maxItems] = ITEM_LIMITS[desk.depth];
  const evidence = selectEvidence(candidates, await previouslyCited(desk.id), Math.min(14, maxItems + 4));

  const skip = (note: string, sourceCount = evidence.length): Outcome => ({
    status: "skipped",
    note,
    briefId: null,
    candidateCount: candidates.length,
    sourceCount,
  });

  if (domainCount(evidence) < desk.minSources) {
    return skip(
      `Found ${domainCount(evidence)} new independent source(s); this desk needs ${desk.minSources}.`,
    );
  }

  const draft = await completeJson({ role: "write", ...writePrompt(desk, evidence), schema: draftSchema, usage });
  draft.items = draft.items.slice(0, maxItems);
  if (!draft.items.length) {
    return skip(draft.skipReason || "Nothing in the sources answered the standing question.");
  }

  const audit = await completeJson({ role: "audit", ...auditPrompt(draft, evidence), schema: auditSchema, usage });
  const items = validCitations(applyAudit(draft, audit), evidence);
  if (!items.length) return skip("No item survived the fact audit.");

  const cited = new Set(items.flatMap((item) => item.sourceIds));
  const sources = evidence
    .filter((e) => cited.has(e.sid))
    .map(({ sid, title, publisher, publishedAt, url }) => ({ sid, title, publisher, publishedAt, url }));
  if (domainCount(sources) < desk.minSources) {
    return skip(
      `Only ${domainCount(sources)} independent source(s) survived the audit; this desk needs ${desk.minSources}.`,
      sources.length,
    );
  }

  const words = [audit.whatChanged, ...items.flatMap((i) => [i.body, i.whyItMatters, i.watch ?? ""])]
    .join(" ")
    .split(/\s+/).length;

  const deskRef = col.desks().doc(desk.id);
  const briefRef = col.briefs().doc(run.id);

  const { brief, current } = await db().runTransaction(async (tx) => {
    const fresh = fromDoc<Desk>(await tx.get(deskRef));
    if (!fresh) throw new Error("desk was deleted during the run");
    const review = fresh.visibility === "public" && fresh.reviewBeforePublish;
    const now = new Date().toISOString();
    const data: Omit<Brief, "id"> = {
      deskId: fresh.id,
      ownerId: fresh.ownerId,
      runId: run.id,
      deskTitle: fresh.title,
      deskSlug: fresh.slug,
      curatorName: fresh.ownerName,
      issueNumber: fresh.issueCount + 1,
      title: audit.title,
      dek: audit.dek,
      whatChanged: audit.whatChanged,
      items,
      pattern: audit.pattern ?? null,
      sources,
      readingTimeMin: Math.max(1, Math.round(words / 220)),
      status: review ? "in_review" : "published",
      createdAt: now,
      publishedAt: review ? null : now,
    };
    tx.set(briefRef, data);
    tx.update(deskRef, { issueCount: fresh.issueCount + 1 });
    return { brief: { ...data, id: briefRef.id }, current: fresh };
  });

  if (brief.status === "in_review") await requestReview(current, brief);
  else await deliverBrief(current, brief);

  return {
    status: "ready",
    note: brief.status === "in_review" ? "Brief filed and waiting for your review." : `Filed issue ${brief.issueNumber}.`,
    briefId: brief.id,
    candidateCount: candidates.length,
    sourceCount: sources.length,
  };
}

/** Executes one claimed run and records its outcome. Never throws. */
export async function executeRun(run: Run): Promise<void> {
  const usage: Usage = { tokens: 0 };
  const runRef = col.runs().doc(run.id);
  const deskRef = col.desks().doc(run.deskId);

  const finish = async (patch: Partial<Run> & Pick<Run, "status">) => {
    const finishedAt = new Date().toISOString();
    // The desk or run may have been deleted while we worked.
    if ((await runRef.get()).exists) await runRef.update({ ...patch, finishedAt, tokens: usage.tokens });
    if ((await deskRef.get()).exists) await deskRef.update({ lastRunAt: finishedAt, lastRunStatus: patch.status });
    console.log(`run ${run.id} ${patch.status}: ${patch.note}`);
  };

  try {
    const desk = fromDoc<Desk>(await deskRef.get());
    if (!desk || desk.status === "archived") {
      await finish({ status: "skipped", note: "The desk is no longer active." });
      return;
    }
    await finish(await research(desk, run, usage));
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.error(`run ${run.id} error:`, message);
    await finish({ status: "failed", note: "The research run hit an error. You can run the desk again." }).catch(
      (inner) => console.error("could not record failure", inner),
    );
  }
}
