"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { introDelay } from "@/lib/intro";
import { HeroFallback } from "./HeroFallback";

// The 3D bundle only downloads when the device qualifies for it.
const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), { ssr: false, loading: () => <HeroFallback /> });

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [enable3d, setEnable3d] = useState(false);
  const [visible, setVisible] = useState(true);
  const [wait] = useState(introDelay);
  const [drift, setDrift] = useState(0);
  // Slow, smoothed drift to the left as the page scrolls (desktop only)
  const { scrollY } = useScroll();
  const x = useSpring(useTransform(scrollY, [0, 700], [0, drift]), { stiffness: 55, damping: 22, mass: 0.8 });

  // 3D on tablets and desktops with WebGL2 only; phones get the static sculpture.
  useEffect(() => {
    let webgl = false;
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); } catch { /* unsupported */ }
    const wide = window.matchMedia("(min-width: 768px)").matches;
    setEnable3d(webgl && wide);
    setDrift(wide && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? -120 : 0);
  }, []);

  // Pause rendering when the hero is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      role="img"
      aria-label="Abstract chrome sculpture of a sphere encircled by orbiting rings"
      style={{ x }}
      className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] md:ml-auto md:max-w-[600px]"
      initial={reduce ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: wait + 0.3, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {enable3d ? <HeroCanvas animate={!reduce && visible} /> : <HeroFallback />}
    </motion.div>
  );
}
