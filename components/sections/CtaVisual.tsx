"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const CtaCanvas = dynamic(() => import("@/components/three/CtaCanvas"), { ssr: false });

/** 3D knot on tablets and desktops with WebGL2; otherwise the simple blue circle. */
export function CtaVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [enable3d, setEnable3d] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let webgl = false;
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); } catch { /* unsupported */ }
    setEnable3d(webgl && window.matchMedia("(min-width: 768px)").matches);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute -bottom-10 -right-6 size-[260px] md:-right-4 md:size-[380px]">
      {enable3d ? <CtaCanvas animate={!reduce && visible} /> : <span className="absolute bottom-0 right-0 size-60 translate-x-8 translate-y-8 rounded-full bg-accent" />}
    </div>
  );
}
