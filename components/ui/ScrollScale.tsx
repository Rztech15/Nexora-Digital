"use client";

import { useRef, type ReactNode } from "react";
import { useScrollAnimation } from "@/lib/gsap";

/** Panel eases from slightly smaller to full size as it rises into view. */
export function ScrollScale({ children, from = 0.94, className }: { children: ReactNode; from?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollAnimation(ref, (g) => {
    g.fromTo(ref.current, { scale: from }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 45%", scrub: true } });
  });
  return <div ref={ref} className={className}>{children}</div>;
}
