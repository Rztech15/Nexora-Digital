import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LIVE_PROJECTS } from "@/lib/live-projects";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";
import { SectionHead } from "@/components/sections/SectionHead";

const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

/** Real, working products. Shown on a dark band so they read as distinct from the concept projects. */
export function LiveWork() {
  return (
    <section id="live-work" className="py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead title="Live projects. Real products.">Working products built by Muhammad Ramzan. Open any of them and explore it for yourself.</SectionHead>
        <div className="grid gap-4 md:grid-cols-12">
          {LIVE_PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06} className={SPANS[i] ?? "md:col-span-6"}>
              <Tilt className="h-full rounded-3xl" max={3}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" data-cursor="Visit" aria-label={`${p.title}, opens in a new tab`} className="group flex h-full min-h-[300px] flex-col justify-between rounded-3xl glass glow-border p-7 transition-colors duration-300 hover:border-accent md:p-9">
                  <div>
                    <div className="flex items-center justify-between">
                      {p.logo ? (
                        <span className="grid size-16 place-items-center overflow-hidden rounded-2xl bg-[#fff] p-2"><Image src={p.logo} alt="" width={64} height={64} className="size-full object-contain" /></span>
                      ) : (
                        <span aria-hidden className="grid size-16 place-items-center rounded-2xl bg-[#fff] font-heading text-xl font-extrabold text-[#0a0a0c]">RZ</span>
                      )}
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-1 text-xs font-semibold"><i className="size-1.5 rounded-full bg-accent" />Live</span>
                    </div>
                    <p className="mt-7 text-[13px] text-ink/55">{p.category}</p>
                    <h3 className="mb-3 mt-1.5 text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl">{p.title}</h3>
                    <p className="max-w-[30em] text-[15px] text-ink/65">{p.text}</p>
                  </div>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <ul className="flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t} className="rounded-full border border-ink/20 px-2.5 py-1 text-xs text-ink/70">{t}</li>)}</ul>
                    <span className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-accent">Visit live site <ArrowUpRight size={16} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                  </div>
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
