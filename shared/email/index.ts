/**
 * The only email entry point in the codebase. To add a service (e.g. Padimail):
 *   1. create providers/<name>.ts exporting a function that returns an EmailProvider
 *   2. register it below
 *   3. set EMAIL_PROVIDER=<name>
 * Nothing else needs to change. See README.md in this folder.
 */
import { consoleProvider } from "./providers/console";
import { resendProvider } from "./providers/resend";
import { smtpProvider } from "./providers/smtp";
import { requireEnv, type EmailMessage, type EmailProvider } from "./types";

const providers: Record<string, () => EmailProvider> = {
  smtp: smtpProvider,
  resend: resendProvider,
  console: consoleProvider,
};

let active: EmailProvider | undefined;

export function emailProvider(): EmailProvider {
  if (!active) {
    const name = process.env.EMAIL_PROVIDER || "smtp";
    const create = providers[name];
    if (!create) {
      throw new Error(`Unknown EMAIL_PROVIDER "${name}". Available: ${Object.keys(providers).join(", ")}`);
    }
    active = create();
  }
  return active;
}

export async function sendEmail(message: EmailMessage) {
  return emailProvider().send({
    ...message,
    from: requireEnv("EMAIL_FROM"),
    replyTo: process.env.EMAIL_REPLY_TO || undefined,
  });
}
