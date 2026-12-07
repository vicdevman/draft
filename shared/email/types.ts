export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
}

export interface EmailProvider {
  readonly name: string;
  /** Checks configuration and, where possible, the connection. Throws if unusable. */
  verify(): Promise<void>;
  /** Sends one message. Throws on failure so the worker can retry. */
  send(message: EmailMessage & { from: string; replyTo?: string }): Promise<{ id: string | null }>;
}

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}
