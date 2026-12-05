import type { Metadata } from "next";
import { PricingCards } from "@/components/sections/PricingCards";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Clear starting prices for portfolio sites, simple and intermediate websites, full-stack web apps and custom software.",
  openGraph: { title: "Pricing | Nexora Digital", description: "Packages from a one-page shop site to custom software." },
};

export default function PricingPage() {
  return (
    <main>
      <header className="py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-6">
          <h1 className="max-w-[12em] text-5xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-7xl">Simple, transparent pricing.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">Five packages, from a single-page shop website to bespoke software. Not sure which suits you? Describe what you need and we will recommend the right fit.</p>
        </div>
      </header>
      <PricingCards showHead={false} />
      <FinalCta />
    </main>
  );
}
