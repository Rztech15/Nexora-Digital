import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms for using the Nexora Digital website." };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use" updated="November 24, 2026"
      intro="By using this website you agree to these terms. If you do not agree, please do not use the site."
      sections={[
        { title: "Concept projects", body: <p>Lumora, Finova and Forma are fictional concept projects created to demonstrate our design and development approach. They are not real client work, and any figures or features shown are illustrative.</p> },
        { title: "Information on this site", body: <p>We aim to keep this site accurate, but its content is general information and not a quote or a binding offer. Project scope, pricing and timelines are agreed separately in writing.</p> },
        { title: "Intellectual property", body: <p>The design, text and code of this website belong to Nexora Digital unless stated otherwise. Please do not copy or reuse them without permission.</p> },
        { title: "Acceptable use", body: <p>Do not misuse the contact form, attempt to disrupt the site, or send unlawful or abusive content.</p> },
        { title: "Changes", body: <p>We may update these terms from time to time. The date at the top shows when they last changed.</p> },
        { title: "Contact", body: <p>Questions about these terms can be sent to <a className="font-semibold text-accent" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p> },
      ]}
    />
  );
}
