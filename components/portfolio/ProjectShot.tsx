"use client";

import { useRef, type ReactNode } from "react";
import { useScrollAnimation } from "@/lib/gsap";

const bar = "block rounded-full";
const box = "rounded-lg border border-line bg-ink/[0.04]";
const line = (w: string, tone = "bg-ink/25") => <i className={`${bar} h-1.5 ${w} ${tone}`} />;
const lamp = "bg-[radial-gradient(circle_at_50%_35%,#fff,#9ea3ab_60%,#3a3e46)]";
const chart = (h: string) => (
  <svg viewBox="0 0 200 60" className={`${h} w-full`} preserveAspectRatio="none" aria-hidden="true">
    <polyline points="0,48 25,40 50,45 75,26 100,31 125,14 150,21 175,7 200,12" fill="none" stroke="#dfe3ea" strokeWidth="2" strokeLinejoin="round" />
    <polyline points="0,55 40,52 80,54 120,48 160,50 200,43" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="3 3" />
  </svg>
);

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-[7%] overflow-hidden rounded-xl border border-line bg-soft shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        {[0, 1, 2].map((i) => <i key={i} className={`${bar} size-1.5 bg-ink/25`} />)}
        <i className={`${bar} ml-2 h-2.5 w-2/5 bg-ink/10`} />
      </div>
      {children}
    </div>
  );
}

// Three distinct screens per concept project (used by the detail-page showcase).
const SCREENS: Record<string, ReactNode[]> = {
  lumora: [
    <div key="a" className="space-y-3 p-4">
      <div className="flex items-center justify-between">{line("w-1/4", "bg-ink/70")}{line("w-1/6")}</div>
      <div className="grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i} className={`${box} space-y-2 p-2`}><div className={`h-14 rounded-md ${lamp}`} />{line("w-4/5")}{line("w-2/5", "bg-accent")}</div>)}</div>
    </div>,
    <div key="b" className="grid grid-cols-5 gap-3 p-4">
      <div className={`col-span-3 h-32 rounded-lg ${lamp}`} />
      <div className="col-span-2 space-y-2.5">{line("w-4/5", "bg-ink/70")}{line("w-3/5")}{line("w-2/5", "bg-accent")}
        <div className="flex gap-1.5 pt-1">{["bg-ink/80", "bg-platinum", "bg-accent"].map((c) => <i key={c} className={`${bar} size-4 ${c}`} />)}</div>
        <i className={`${bar} mt-2 block h-6 w-full bg-accent`} /></div>
    </div>,
    <div key="c" className="grid grid-cols-5 gap-3 p-4">
      <div className="col-span-3 space-y-2.5">{[0, 1, 2, 3].map((i) => <i key={i} className="block h-5 w-full rounded-md border border-line bg-ink/[0.04]" />)}<i className={`${bar} mt-1 block h-6 w-2/5 bg-accent`} /></div>
      <div className={`${box} col-span-2 space-y-2 p-2.5`}>{line("w-3/5", "bg-ink/60")}{[0, 1].map((i) => <div key={i} className="flex items-center gap-2"><i className="block size-6 rounded bg-ink/20" />{line("w-3/5")}</div>)}{line("w-2/5", "bg-accent")}</div>
    </div>,
  ],
  finova: [
    <div key="a" className="space-y-3 p-4">
      <div className="grid grid-cols-3 gap-3">{["w-3/5", "w-2/3", "w-1/2"].map((w, i) => <div key={i} className={`${box} space-y-2 p-2.5`}>{line("w-2/5")}<i className={`${bar} block h-3 ${w} ${i === 0 ? "bg-accent" : "bg-ink/60"}`} /></div>)}</div>
      <div className={`${box} p-3`}>{chart("h-14")}</div>
      <div className="space-y-2">{[0, 1].map((i) => <div key={i} className="flex items-center justify-between">{line("w-1/3")}{line("w-1/6", "bg-accent")}</div>)}</div>
    </div>,
    <div key="b" className="space-y-3 p-4">
      <div className="flex items-center justify-between">{line("w-1/4", "bg-ink/70")}<div className="flex gap-2">{line("w-8", "bg-accent")}{line("w-8")}</div></div>
      <div className={`${box} p-3`}>{chart("h-24")}</div>
      <div className="flex justify-between">{[0, 1, 2, 3].map((i) => <span key={i}>{line("w-8")}</span>)}</div>
    </div>,
    <div key="c" className="space-y-2.5 p-4">
      {[0, 1, 2, 3].map((i) => <div key={i} className={`${box} flex items-center gap-3 p-2`}><i className="block size-6 shrink-0 rounded-full bg-ink/25" /><div className="flex-1 space-y-1.5">{line("w-1/2", "bg-ink/50")}{line("w-1/3")}</div>{line("w-8", i % 2 ? "bg-ink/50" : "bg-accent")}</div>)}
    </div>,
  ],
  forma: [
    <div key="a" className="space-y-3 p-4">
      <div className="flex items-center justify-between">{line("w-1/6", "bg-ink/70")}<div className="flex w-1/3 justify-between">{line("w-1/4")}{line("w-1/4")}{line("w-1/4")}</div></div>
      <div className="space-y-1.5 pt-1"><i className={`${bar} block h-3.5 w-4/5 bg-ink/80`} /><i className={`${bar} block h-3.5 w-3/5 bg-ink/80`} /></div>
      <div className="grid grid-cols-5 gap-3"><div className="col-span-3 h-16 rounded-lg bg-[linear-gradient(135deg,#3a3e46,#9ea3ab)]" /><div className="col-span-2 h-16 rounded-lg bg-[linear-gradient(135deg,#9ea3ab,#e6e8ec)]" /></div>
      <i className={`${bar} block h-5 w-20 bg-accent`} />
    </div>,
    <div key="b" className="space-y-2.5 p-4">
      {[0, 1, 2].map((i) => <div key={i} className="flex items-center gap-3 border-b border-line pb-2.5">{line("w-4", "bg-accent")}<i className={`${bar} h-3 flex-1 bg-ink/70`} style={{ maxWidth: `${70 - i * 12}%` }} /><i className="ml-auto block h-8 w-14 rounded-md bg-[linear-gradient(135deg,#3a3e46,#9ea3ab)]" /></div>)}
    </div>,
    <div key="c" className="space-y-3 p-4">
      <i className={`${bar} block h-3.5 w-3/5 bg-ink/80`} /><i className={`${bar} block h-3.5 w-2/5 bg-ink/80`} />
      {[0, 1].map((i) => <i key={i} className="block h-5 w-full rounded-md border border-line bg-ink/[0.04]" />)}
      <i className="block h-12 w-full rounded-md border border-line bg-ink/[0.04]" /><i className={`${bar} block h-5 w-20 bg-accent`} />
    </div>,
  ],
};

/** Mock interface previews for the concept projects. Swap for real screenshots in /public/images later. */
export function ProjectShot({ slug, title, variant = 0, className = "" }: { slug: string; title: string; variant?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useScrollAnimation(ref, (g) => {
    g.fromTo(ref.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 90%", once: true } });
    g.fromTo(layer.current, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
  });

  const screens = SCREENS[slug] ?? [];
  return (
    <div ref={ref} role="img" aria-label={`Concept preview for ${title}`} className={`relative aspect-[4/3] overflow-hidden border-b border-line bg-soft ${className}`}>
      <div ref={layer} className="absolute inset-[-6%] will-change-transform">
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <Frame>{screens[variant] ?? screens[0]}</Frame>
        </div>
      </div>
    </div>
  );
}
