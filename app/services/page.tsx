import type { Metadata } from "next";
import { SERVICE_DETAILS } from "@/lib/services";
import { ServiceSection } from "@/components/services/ServiceSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom websites, landing pages, UI/UX design, AI-powered solutions, business websites and branding from Nexora Digital.",
  openGraph: { title: "Services | Nexora Digital", description: "Design and development services for ambitious businesses." },
};

export default function ServicesPage() {
  return (
    <main>
      <header className="border-b border-line py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-6">
          <h1 className="max-w-[14em] text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">Design and engineering, from concept to launch.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">Six disciplines delivered by one team. Engage us for a single service or combine several, and we will scope the work around your objectives.</p>
          <nav aria-label="Services" className="mt-8 flex flex-wrap gap-2">
            {SERVICE_DETAILS.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink">{s.title}</a>)}
          </nav>
        </div>
      </header>
      {SERVICE_DETAILS.map((s, i) => <ServiceSection key={s.id} s={s} tinted={i % 2 === 1} />)}
      <FinalCta />
    </main>
  );
}
