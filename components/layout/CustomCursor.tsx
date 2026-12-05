"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

/**
 * Desktop-only cursor ring that follows the mouse. The native cursor is never hidden.
 * Grows over links and buttons; shows a label over elements with data-cursor="Label".
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [shown, setShown] = useState(false);
  const [kind, setKind] = useState<"base" | "link" | "label">("base");
  const [label, setLabel] = useState("");
  const x = useSpring(0, { stiffness: 500, damping: 40, mass: 0.4 });
  const y = useSpring(0, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX); y.set(e.clientY); setShown(true);
      const t = e.target instanceof Element ? e.target : null;
      const tagged = t?.closest<HTMLElement>("[data-cursor]");
      if (tagged) { setKind("label"); setLabel(tagged.dataset.cursor ?? ""); return; }
      setKind(t?.closest("a,button,summary,select,input,textarea,label") ? "link" : "base");
    };
    const leave = () => setShown(false);
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { document.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, [x, y]);

  if (!enabled) return null;
  const size = kind === "label" ? 84 : kind === "link" ? 44 : 16;
  const look = kind === "base" ? "border-ink/40" : kind === "link" ? "border-accent bg-accent/10" : "border-accent bg-accent text-white";
  return (
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[90]">
      <motion.div animate={{ width: size, height: size, opacity: shown ? 1 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 26 }} className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border ${look}`}>
        {kind === "label" && <span className="font-heading text-xs font-bold">{label}</span>}
      </motion.div>
    </motion.div>
  );
}
