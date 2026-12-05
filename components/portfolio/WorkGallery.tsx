"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CATEGORIES, PROJECTS, type Category } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

export function WorkGallery() {
  const [active, setActive] = useState<Category | "All">("All");
  const reduce = useReducedMotion();
  // Filtering changes page height; re-measure scroll triggers after the layout settles.
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 450); return () => clearTimeout(t); }, [active]);
  const shown = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(active));
  const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${on ? "border-ink bg-ink text-white" : "border-line text-muted hover:border-accent hover:text-ink"}`;

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((c) => <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)} className={chip(active === c)}>{c}</button>)}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li key={p.slug} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
              <ProjectCard p={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
