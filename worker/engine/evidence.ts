import type { Source } from "../../shared/types";
import type { Candidate } from "./search";

export interface Evidence extends Source {
  content: string;
}

const TRACKING = /^(utm_|fbclid|gclid|mc_|ref$)/i;

export function canonicalUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    url.hash = "";
    [...url.searchParams.keys()].filter((key) => TRACKING.test(key)).forEach((key) => url.searchParams.delete(key));
    url.hostname = url.hostname.replace(/^www\./, "");
    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

export const publisherOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const domainCount = (sources: { url: string }[]) =>
  new Set(sources.map((source) => publisherOf(source.url))).size;

/**
 * Dedupes candidates, drops anything the desk already cited and thin pages,
 * then picks the strongest while keeping publishers diverse.
 */
export function selectEvidence(
  candidates: Candidate[],
  alreadyCited: Set<string>,
  limit: number,
): Evidence[] {
  const seen = new Set<string>();
  const perDomain = new Map<string, number>();
  const picked: Evidence[] = [];

  for (const candidate of [...candidates].sort((a, b) => b.score - a.score)) {
    if (picked.length >= limit) break;
    const url = canonicalUrl(candidate.url);
    const titleKey = candidate.title.toLowerCase().replace(/\W+/g, " ").trim();
    if (!url || seen.has(url) || seen.has(titleKey) || alreadyCited.has(url)) continue;
    if (candidate.content.length < 200) continue;

    const publisher = publisherOf(url);
    if ((perDomain.get(publisher) ?? 0) >= 3) continue;

    seen.add(url).add(titleKey);
    perDomain.set(publisher, (perDomain.get(publisher) ?? 0) + 1);
    const published = candidate.publishedAt ? new Date(candidate.publishedAt) : null;
    picked.push({
      sid: `S${picked.length + 1}`,
      url,
      title: candidate.title.slice(0, 300),
      publisher,
      publishedAt: published && !Number.isNaN(published.getTime()) ? published.toISOString() : null,
      content: candidate.content.slice(0, 3500),
    });
  }
  return picked;
}
