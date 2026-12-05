import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Nexora Digital handles information you send through this website." };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy" updated="November 24, 2026"
      intro="This page explains what information this website collects and how it is used. We keep it to what is needed to reply to your enquiry."
      sections={[
        { title: "What we collect", body: <p>When you use the contact form, we receive your name, email address, company name (if given), the service you are interested in, your budget range (if given) and your project description.</p> },
        { title: "How we use it", body: <p>We use this information only to read and reply to your enquiry. We do not sell your information or use it for unrelated marketing.</p> },
        { title: "Email delivery", body: <p>Messages are delivered to us through Resend, an email delivery service, which processes your message on our behalf.</p> },
        { title: "Cookies and analytics", body: <p>This website does not currently use advertising cookies or analytics. If that changes, this page will be updated.</p> },
        { title: "Keeping and deleting your information", body: <p>We keep enquiry emails only as long as needed to respond and follow up. To ask us to delete your information, email <a className="font-semibold text-accent" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p> },
        { title: "Contact", body: <p>Questions about this policy can be sent to <a className="font-semibold text-accent" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p> },
      ]}
    />
  );
}
