import { applyUnsubscribe } from "@/shared/unsubscribe";

/** RFC 8058 one-click unsubscribe, called by mail clients. */
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const result = await applyUnsubscribe(token);
  return new Response(result ?? "Invalid link", { status: result ? 200 : 400 });
}
