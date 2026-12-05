"use client";

import { useCallback, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";
import { SectionHead } from "@/components/sections/SectionHead";
import { ServiceOffers, type OpenService } from "./ServiceOffers";
import { AiIcon, AiVisual, BrandIcon, BrandVisual, DesignIcon, DesignVisual, WebIcon, WebVisual } from "./ServiceVisuals";

type Card = { id: string; num: string; title: string; text: string; wide: boolean; service: string; icon: ReactNode; visual: ReactNode };

// Asymmetric 12-column composition: 7+5, then 5+7.
const CARDS: Card[] = [
  { id: "web", num: "01", title: "Web development", text: "High-performance, accessible websites and web applications, engineered on modern frameworks and built to scale with your business.", wide: true, service: "Custom website development", icon: <WebIcon />, visual: <WebVisual /> },
  { id: "design", num: "02", title: "UI/UX design", text: "Considered interfaces shaped by how your customers think, behave and decide.", wide: false, service: "UI/UX design", icon: <DesignIcon />, visual: <DesignVisual /> },
  { id: "ai", num: "03", title: "AI solutions", text: "Intelligent automation and assistants that remove repetitive work and sharpen decision-making.", wide: false, service: "AI-powered solutions", icon: <AiIcon />, visual: <AiVisual /> },
  { id: "brand", num: "04", title: "Branding & digital identity", text: "Cohesive identities, typography and colour systems that hold together across every screen and channel.", wide: true, service: "Branding & digital identity", icon: <BrandIcon />, visual: <BrandVisual /> },
];

export function ServiceBento() {
  const [open, setOpen] = useState<OpenService | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="services" className="border-y border-line bg-soft py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead title="Four disciplines. One standard of excellence.">Strategy, design and engineering delivered by a single team, so every detail stays aligned from first concept to final launch.</SectionHead>
        <div className="grid gap-4 md:grid-cols-12">
          {CARDS.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06} className={c.wide ? "md:col-span-7" : "md:col-span-5"}>
              <Tilt className="h-full rounded-[28px]" max={4}>
                <div onClick={() => setOpen({ id: c.id, title: c.title, service: c.service })} className={`glass glow-border group relative flex h-full min-h-[380px] cursor-pointer flex-col overflow-hidden rounded-[28px] p-7 transition-colors duration-300 hover:border-accent md:p-9 ${c.wide ? "md:flex-row md:gap-8" : ""}`}>
                  <div className={`relative z-10 flex flex-col ${c.wide ? "md:w-[46%]" : ""}`}>
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-full border border-ink/15 text-accent">{c.icon}</span>
                      <span className="font-heading text-sm font-bold text-ink/45">{c.num}</span>
                    </div>
                    <h3 className="mt-6 text-3xl font-extrabold leading-[1.05] tracking-tight md:text-[34px]">{c.title}</h3>
                    <p className="mt-3 max-w-[24em] text-[15px] text-ink/65">{c.text}</p>
                    <button type="button" aria-haspopup="dialog" className="mt-6 inline-flex items-center gap-2 self-start font-heading text-sm font-bold text-accent">
                      Learn more <ArrowUpRight size={16} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                  <div className={`relative mt-8 min-h-48 flex-1 ${c.wide ? "md:mt-0" : ""}`}>{c.visual}</div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
      <ServiceOffers service={open} onClose={close} />
    </section>
  );
}
