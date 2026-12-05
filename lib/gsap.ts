"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Runs GSAP/ScrollTrigger code only when the visitor has NOT asked for reduced motion.
 * Everything created inside `build` is reverted automatically on unmount, so no
 * triggers or listeners leak. GSAP owns scroll-driven motion; Motion owns UI interactions.
 */
export function useScrollAnimation(scope: RefObject<HTMLElement | null>, build: (g: typeof gsap) => void) {
  useEffect(() => {
    if (!scope.current) return;
    if (!registered) { gsap.registerPlugin(ScrollTrigger); registered = true; }
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => { build(gsap); });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
