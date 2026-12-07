import nodemailer from "nodemailer";
import { requireEnv, type EmailProvider } from "../types";

export function smtpProvider(): EmailProvider {
  const port = Number(process.env.SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: requireEnv("SMTP_HOST"),
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: requireEnv("SMTP_PASS") }
      : undefined,
    connectionTimeout: 15_000,
    socketTimeout: 30_000,
  });

  return {
    name: "smtp",
    async verify() {
      await transport.verify();
    },
    async send(message) {
      const info = await transport.sendMail(message);
      return { id: info.messageId ?? null };
    },
  };
}
