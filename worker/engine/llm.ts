import type { z } from "zod";
import { requireEnv } from "../../shared/email/types";

/** Any OpenAI-compatible chat completions API (OpenRouter, OpenAI, Groq, Gemini, local). */
export interface Usage {
  tokens: number;
}

export function extractJson(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("model returned no JSON object");
  return JSON.parse(text.slice(start, end + 1));
}

async function complete(model: string, system: string, user: string, usage: Usage): Promise<string> {
  const baseUrl = (process.env.LLM_BASE_URL || "https://openrouter.ai/api/v1").replace(/\/$/, "");
  const apiKey = requireEnv("LLM_API_KEY");

  const request = (jsonMode: boolean) =>
    fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: Number(process.env.LLM_MAX_TOKENS ?? 6000),
        response_format: jsonMode ? { type: "json_object" } : undefined,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
      signal: AbortSignal.timeout(180_000),
    });

  let response = await request(true);
  // Some models reject JSON mode; the prompt still asks for JSON.
  if (response.status === 400) response = await request(false);
  if (!response.ok) {
    throw new Error(`model ${response.status}: ${(await response.text()).slice(0, 300)}`);
  }

  const body = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
    usage?: { total_tokens?: number };
  };
  usage.tokens += body.usage?.total_tokens ?? 0;
  const content = body.choices?.[0]?.message?.content;
  if (!content) throw new Error("model returned an empty response");
  return content;
}

/** Calls the model and validates its JSON, giving it one chance to correct itself. */
export async function completeJson<T>(options: {
  role: "write" | "audit";
  system: string;
  user: string;
  schema: z.ZodType<T>;
  usage: Usage;
}): Promise<T> {
  const model =
    (options.role === "audit" ? process.env.LLM_AUDIT_MODEL : undefined) || requireEnv("LLM_MODEL");
  let problem = "";

  for (let attempt = 0; attempt < 2; attempt++) {
    const text = await complete(
      model,
      options.system,
      problem
        ? `${options.user}\n\nYour previous reply was rejected: ${problem}\nReply with valid JSON only.`
        : options.user,
      options.usage,
    );
    try {
      return options.schema.parse(extractJson(text));
    } catch (error) {
      problem = error instanceof Error ? error.message.slice(0, 500) : "invalid JSON";
    }
  }
  throw new Error(`model output was invalid: ${problem}`);
}
