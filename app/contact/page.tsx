import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SERVICES } from "@/lib/contact-schema";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Nexora Digital about your project and get a reply by email.",
  openGraph: { title: "Contact Nexora Digital", description: "Let’s create something extraordinary." },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const defaultService = SERVICES.find((x) => x === service);

  return (
    <main className="border-b border-line">
      <div className="mx-auto grid max-w-[1180px] gap-14 px-6 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="text-[clamp(40px,6vw,76px)] font-extrabold leading-[1.02] tracking-[-0.035em]">Let’s create something extraordinary.</h1>
          <p className="mt-6 max-w-md text-lg text-muted">Tell us about your project. Share a few details and we will respond by email.</p>
          <p className="mt-10 text-sm text-muted">Prefer email?</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-heading text-xl font-bold transition-colors hover:text-accent">{CONTACT_EMAIL}</a>
        </div>
        <div className="glass glow-border rounded-[28px] p-6 sm:p-10">
          <ContactForm defaultService={defaultService} />
        </div>
      </div>
    </main>
  );
}
