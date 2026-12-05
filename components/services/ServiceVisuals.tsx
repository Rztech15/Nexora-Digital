import type { CSSProperties, ReactNode } from "react";

/* Custom line icons (24px grid) */
const icon = (d: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
export const WebIcon = () => icon(<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />);
export const DesignIcon = () => icon(<path d="M4 20l4-1 11-11a2.1 2.1 0 00-3-3L5 16l-1 4zM14 7l3 3" />);
export const AiIcon = () => icon(<><circle cx="12" cy="12" r="2.2" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></>);
export const BrandIcon = () => icon(<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />);

/* Web development: stacked layers in CSS 3D that fan apart on hover */
export function WebVisual() {
  const layers = [
    { z0: "0px", z1: "0px", bg: "bg-ink/5" },
    { z0: "14px", z1: "46px", bg: "bg-ink/10" },
    { z0: "28px", z1: "92px", bg: "bg-ink/[0.15]" },
  ];
  return (
    <div className="absolute inset-0 grid place-items-center [perspective:900px]" aria-hidden="true">
      <div className="relative h-36 w-52 [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-32deg)]">
        {layers.map((l, i) => (
          <div key={i} style={{ "--z0": l.z0, "--z1": l.z1 } as CSSProperties} className={`absolute inset-0 rounded-2xl border border-ink/25 transition-transform duration-700 ease-out [transform:translateZ(var(--z0))] group-hover:[transform:translateZ(var(--z1))] ${l.bg}`}>
            {i === 2 && (
              <div className="space-y-2 p-4">
                <i className="block h-1.5 w-10 rounded bg-accent" />
                <i className="block h-1.5 w-24 rounded bg-ink/50" />
                <i className="block h-1.5 w-16 rounded bg-ink/30" />
                <i className="block h-1.5 w-20 rounded bg-ink/30" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* UI/UX: a wireframe artboard with a selected frame and cursor */
export function DesignVisual() {
  const corner = "absolute size-2 border border-accent bg-white";
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-2xl border border-line bg-soft [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px]">
      <i className="absolute left-[10%] top-[14%] h-3 w-[34%] rounded bg-ink/80" />
      <i className="absolute left-[10%] top-[28%] h-2 w-[22%] rounded bg-platinum" />
      <div className="absolute left-[34%] top-[46%] h-[34%] w-[48%] border border-accent bg-accent/10 transition-transform duration-500 ease-out group-hover:translate-x-5 group-hover:translate-y-2">
        <i className={`${corner} -left-1 -top-1`} /><i className={`${corner} -right-1 -top-1`} /><i className={`${corner} -bottom-1 -left-1`} /><i className={`${corner} -bottom-1 -right-1`} />
        <svg width="20" height="20" viewBox="0 0 20 20" className="absolute -bottom-3 -right-3"><path d="M3 2l5 14 2.2-5.8L16 8z" fill="#eceef1" stroke="#0a0a0c" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      </div>
    </div>
  );
}

/* AI: orbiting rings and nodes around a glowing blue core */
export function AiVisual() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <svg viewBox="-110 -110 220 220" className="h-full max-h-60 w-auto animate-[spin_70s_linear_infinite] motion-reduce:animate-none">
        <circle r="40" fill="none" stroke="#bfc4cc" />
        <circle r="72" fill="none" stroke="#bfc4cc" strokeDasharray="3 6" />
        <circle r="104" fill="none" stroke="rgba(255,255,255,0.08)" />
        <circle cx="40" cy="0" r="4" fill="#eceef1" />
        <circle cx="-51" cy="51" r="3.5" fill="#bfc4cc" />
        <circle cx="0" cy="-72" r="5" fill="#eceef1" />
        <circle cx="73" cy="73" r="4" fill="#dfe3ea" />
        <circle cx="-104" cy="0" r="3.5" fill="#70747c" />
      </svg>
      <span className="absolute size-10 rounded-full bg-accent shadow-[0_0_48px_10px_rgba(255,255,255,0.22)] transition-transform duration-500 group-hover:scale-125" />
    </div>
  );
}

/* Branding: type specimen, logo mark and palette */
export function BrandVisual() {
  const palette = ["#0a0a0c", "#3a3e46", "#9ea3ab", "#dfe3ea", "#ffffff"];
  return (
    <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
      <div className="flex items-start justify-between">
        <span className="font-heading text-[110px] font-extrabold leading-[0.85] tracking-tighter text-ink md:text-[150px]">Aa</span>
        <svg width="44" height="44" viewBox="0 0 30 30"><rect width="30" height="30" rx="9" fill="#eceef1" /><path d="M9 22V8l12 14V8" stroke="#0a0a0c" strokeWidth="2.6" fill="none" strokeLinejoin="round" /></svg>
      </div>
      <div className="flex items-center gap-2">
        {palette.map((c, i) => (
          <span key={c} style={{ background: c, transitionDelay: `${i * 45}ms` }} className="size-9 rounded-full border border-ink/15 transition-transform duration-300 group-hover:-translate-y-2" />
        ))}
      </div>
    </div>
  );
}
