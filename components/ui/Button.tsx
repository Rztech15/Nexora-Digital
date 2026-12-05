"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useSpring } from "motion/react";

const MotionLink = motion.create(Link);

const base = "inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] px-6 py-3.5 font-heading text-[15px] font-bold transition-colors duration-200 active:scale-[0.98]";
const variants = {
  primary: "border-accent bg-accent text-white hover:bg-[#ffffff]",
  outline: "border-ink text-ink hover:bg-ink hover:text-white",
  light: "border-white bg-white text-ink hover:bg-soft",
} as const;

/** Link-styled button with a magnetic pull toward the cursor (mouse only, off for reduced motion). */
export function Button({ href, variant = "outline", children, className = "" }: { href: string; variant?: keyof typeof variants; children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.6 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.6 });
  const rect = useRef<DOMRect | null>(null);
  const clamp = (n: number) => Math.max(-10, Math.min(10, n));

  const props = {
    className: `${base} ${variants[variant]} ${className}`,
    style: { x, y },
    onPointerEnter: (e: PointerEvent<HTMLAnchorElement>) => { if (!reduce && e.pointerType === "mouse") rect.current = e.currentTarget.getBoundingClientRect(); },
    onPointerMove: (e: PointerEvent<HTMLAnchorElement>) => {
      const r = rect.current;
      if (!r || e.pointerType !== "mouse") return;
      x.set(clamp((e.clientX - (r.left + r.width / 2)) * 0.25));
      y.set(clamp((e.clientY - (r.top + r.height / 2)) * 0.25));
    },
    onPointerLeave: () => { rect.current = null; x.set(0); y.set(0); },
  };

  return href.startsWith("mailto:") ? <motion.a href={href} {...props}>{children}</motion.a> : <MotionLink href={href} {...props}>{children}</MotionLink>;
}
