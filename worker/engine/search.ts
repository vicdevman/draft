import { requireEnv } from "../../shared/email/types";

export interface Candidate {
  url: string;
  title: string;
  content: string;
  publishedAt: string | null;
  score: number;
}

export interface SearchRequest {
  query: string;
  days: number;
  includeDomains: string[];
  excludeDomains: string[];
}

export interface SearchProvider {
  search(request: SearchRequest): Promise<Candidate[]>;
}

interface TavilyResult {
  url: string;
  title?: string;
  content?: string;
  raw_content?: string | null;
  published_date?: string;
  score?: number;
}

function tavily(): SearchProvider {
  const apiKey = requireEnv("SEARCH_API_KEY");
  const baseUrl = process.env.SEARCH_BASE_URL || "https://api.tavily.com";

  return {
    async search(request) {
      const response = await fetch(`${baseUrl}/search`, {
        method: "POST",
        headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
        body: JSON.stringify({
          query: request.query,
          topic: "news",
          days: request.days,
          search_depth: "advanced",
          max_results: 10,
          include_raw_content: true,
          include_domains: request.includeDomains.length ? request.includeDomains : undefined,
          exclude_domains: request.excludeDomains.length ? request.excludeDomains : undefined,
        }),
        signal: AbortSignal.timeout(60_000),
      });
      if (!response.ok) {
        throw new Error(`search ${response.status}: ${(await response.text()).slice(0, 300)}`);
      }
      const body = (await response.json()) as { results?: TavilyResult[] };
      return (body.results ?? []).map((result) => ({
        url: result.url,
        title: result.title?.trim() || result.url,
        content: (result.raw_content || result.content || "").trim(),
        publishedAt: result.published_date ?? null,
        score: result.score ?? 0,
      }));
    },
  };
}

const providers: Record<string, () => SearchProvider> = { tavily };

export function searchProvider(): SearchProvider {
  const name = process.env.SEARCH_PROVIDER || "tavily";
  const create = providers[name];
  if (!create) throw new Error(`Unknown SEARCH_PROVIDER "${name}"`);
  return create();
}
