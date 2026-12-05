"use client";

import { useRef, type ReactNode } from "react";
import { useScrollAnimation } from "@/lib/gsap";

/** One subtle fade-and-rise when the element first scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollAnimation(ref, (g) => {
    g.from(ref.current, { opacity: 0, y: 24, duration: 0.8, delay, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } });
  });
  return <div ref={ref} className={className}>{children}</div>;
}
