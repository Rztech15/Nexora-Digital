"use client";

import { useRef } from "react";
import { useScrollAnimation } from "@/lib/gsap";

/** Heading whose words rise in one after another when scrolled into view. */
export function StaggerHeading({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useScrollAnimation(ref, (g) => {
    g.from(ref.current!.querySelectorAll("[data-w]"), { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.06, scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
  });
  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="-mb-[0.1em] mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom">
          <span data-w className="inline-block">{w}</span>
        </span>
      ))}
    </h2>
  );
}
