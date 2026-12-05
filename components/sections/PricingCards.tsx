import { Check } from "lucide-react";
import { PACKAGES } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";
import { SectionHead } from "./SectionHead";

const SPANS = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];

/** Flat package cards: five website and software tiers with starting prices. */
export function PricingCards({ showHead = true }: { showHead?: boolean }) {
  return (
    <section id="pricing" className="border-t border-line py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        {showHead && <SectionHead title="Choose the package that suits you.">Transparent starting prices for projects of every scale, from a single-page shop website to bespoke software.</SectionHead>}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} className={SPANS[i]}>
              <Tilt className="h-full rounded-3xl" max={4}><article className={`glass glow-border flex h-full flex-col rounded-3xl p-7 md:p-8 ${p.recommended ? "ring-1 ring-accent" : ""}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-lg font-bold">{p.name}</h3>
                  {p.recommended && <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">Recommended</span>}
                </div>
                {p.custom ? (<><p className="mt-6 text-sm text-muted">Pricing</p><p className="font-heading text-4xl font-extrabold tracking-tight">Custom quote</p><p className="text-sm text-muted">Priced per project</p></>) : (<><p className="mt-6 text-sm text-muted">Starting from</p><p className="font-heading text-4xl font-extrabold tracking-tight">PKR {p.pkr}</p><p className="text-sm text-muted">approx. ${p.usd} USD</p></>)}
                <p className="mt-6 text-[15px] text-muted">{p.bestFor}</p>
                <ul className="my-6 flex-1 space-y-2.5">
                  {p.includes.map((x) => <li key={x} className="flex gap-2.5 text-[15px]"><Check size={18} aria-hidden className="mt-0.5 shrink-0 text-accent" />{x}</li>)}
                </ul>
                <Button href={`/contact?service=${encodeURIComponent(p.service)}`} variant={p.recommended ? "primary" : "outline"}>Request a quote</Button>
              </article></Tilt>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 rounded-r-xl border-l-[3px] border-accent bg-soft px-4 py-3.5 text-sm text-muted">These are starting prices and rise with the level of detail and features required. The final investment depends on scope, features and content, and is confirmed in writing before work begins. Domain and hosting are billed separately as annual costs. USD figures are approximate.</p>
      </div>
    </section>
  );
}
