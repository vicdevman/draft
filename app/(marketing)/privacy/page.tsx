import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      sections={[
        ["What we store", "Your name, email address, timezone, the desks you create, the briefs they produce, your subscriptions, saved and read state, and feedback you send."],
        ["Who processes it", "Google Firebase (sign-in and database), our web and server hosts, a web search provider and an AI model provider (they receive your desk's title, question and topics), and an email delivery provider (your address and the brief)."],
        ["What not to put in a desk", "Do not put confidential or sensitive personal information in a desk question. It is sent to third-party search and AI services."],
        ["Public desks", "If you make a desk public, its question, your display name and its published briefs are visible to anyone. Subscribers are not shown your email, and you are not shown theirs."],
        ["Cookies", "One essential session cookie keeps you signed in. We do not use advertising cookies."],
        ["Your choices", "You can download your data or delete your account at any time from Settings. Every email has an unsubscribe link."],
        ["Contact", "Use the beta feedback form in Settings, or reply to any email we send you."],
      ]}
    />
  );
}
