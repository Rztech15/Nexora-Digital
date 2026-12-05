"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Brief branded intro, once per browser session. A tiny inline script in <head> sets
 * `data-intro` (never for reduced motion or repeat visits), so there is no flash and
 * no-JS visitors never see the overlay.
 */
export function IntroLoader() {
  const [phase, setPhase] = useState<"idle" | "exit" | "done">("idle");

  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.intro) { setPhase("done"); return; }
    const t1 = setTimeout(() => setPhase("exit"), 1500);
    const t2 = setTimeout(() => {
      root.removeAttribute("data-intro");
      try { sessionStorage.setItem("nx-intro", "1"); } catch { /* storage unavailable */ }
      setPhase("done");
    }, 2250);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (phase === "done") return null;
  return (
    <div id="intro" aria-hidden="true" className={`fixed inset-0 z-[100] place-items-center bg-ivory transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${phase === "exit" ? "-translate-y-full" : ""}`}>
      <div className="flex flex-col items-center gap-7">
        <span className="block [perspective:600px]">
          <Image className="nx-flip h-20 w-auto" src="/images/nexora-icon.png" alt="" width={306} height={175} priority />
        </span>
        <p className="font-heading text-2xl font-extrabold tracking-tight sm:text-4xl">
          {["Welcome", "to", "Nexora"].map((w, i) => (
            <span key={w} className="nx-word mr-[0.28em] inline-block last:mr-0" style={{ animationDelay: `${0.5 + i * 0.18}s` }}>{w}</span>
          ))}
        </p>
        <span className="block h-px w-40 overflow-hidden bg-line"><span className="nx-load block h-full bg-accent" style={{ animationDuration: "1.5s" }} /></span>
      </div>
    </div>
  );
}
