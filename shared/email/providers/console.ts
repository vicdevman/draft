import type { EmailProvider } from "../types";

/** Local development only: prints messages instead of sending them. */
export function consoleProvider(): EmailProvider {
  return {
    name: "console",
    async verify() {
      if (process.env.NODE_ENV === "production") {
        throw new Error("EMAIL_PROVIDER=console is not allowed in production");
      }
    },
    async send(message) {
      console.log(`[email:console] to=${message.to} subject=${message.subject}\n${message.text}`);
      return { id: null };
    },
  };
}
