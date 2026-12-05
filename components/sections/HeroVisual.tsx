"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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

  // 3D on tablets and desktops with WebGL2 only; phones get the static sculpture.
  useEffect(() => {
    let webgl = false;
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); } catch { /* unsupported */ }
    setEnable3d(webgl && window.matchMedia("(min-width: 768px)").matches);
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
      aria-label="Abstract chrome and glass sculpture with a blue core"
      className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] md:ml-auto md:max-w-[520px]"
      initial={reduce ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: wait + 0.3, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {enable3d ? <HeroCanvas animate={!reduce && visible} /> : <HeroFallback />}
    </motion.div>
  );
}
