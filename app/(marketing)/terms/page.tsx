import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Beta terms"
      sections={[
        ["A beta", "Draft is an early test product provided as is, with no uptime or accuracy guarantee. Features and data may change or be removed."],
        ["AI-written briefs", "Briefs are researched and written by AI from web sources and checked by a second AI pass. They can be wrong, incomplete or out of date. Verify anything important at the linked source. Nothing here is financial, legal or medical advice."],
        ["Your desks", "You are responsible for the questions you ask and for what you publish. Do not use Draft to target private individuals, mislead people or break the law. We may unpublish or remove content."],
        ["Sources", "Briefs summarise and link to third-party material, which belongs to its publishers. Publishers may ask us to exclude their site."],
        ["Limits", "The beta limits the number of desks and manual runs per account."],
        ["Ending", "You can delete your account at any time. We may suspend accounts that abuse the service."],
      ]}
    />
  );
}
