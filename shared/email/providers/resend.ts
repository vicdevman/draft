import { requireEnv, type EmailProvider } from "../types";

export function resendProvider(): EmailProvider {
  const apiKey = requireEnv("RESEND_API_KEY");

  return {
    name: "resend",
    async verify() {
      // Resend has no side-effect-free check for send-only keys; a bad key fails on first send.
    },
    async send({ from, to, subject, html, text, headers, replyTo }) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, html, text, headers, reply_to: replyTo }),
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok) {
        throw new Error(`resend ${response.status}: ${(await response.text()).slice(0, 300)}`);
      }
      const body = (await response.json()) as { id?: string };
      return { id: body.id ?? null };
    },
  };
}
