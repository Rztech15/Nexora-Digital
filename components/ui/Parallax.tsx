"use client";

import { useRef, type ReactNode } from "react";
import { useScrollAnimation } from "@/lib/gsap";

/** Moves its content slowly against the scroll direction (scrubbed, subtle). */
export function Parallax({ children, distance = 30, className }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useScrollAnimation(ref, (g) => {
    g.fromTo(inner.current, { y: distance }, { y: -distance, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
  });
  return <div ref={ref} className={className}><div ref={inner} className="will-change-transform">{children}</div></div>;
}
