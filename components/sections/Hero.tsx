"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { introDelay } from "@/lib/intro";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";
import { HeroVisual } from "./HeroVisual";

const HEADLINE = "We create digital experiences beyond expectation.";

export function Hero() {
  const reduce = useReducedMotion();
  const [wait] = useState(introDelay);
  const words = HEADLINE.split(" ");
  return (
    <section className="py-14 md:py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          <h1 className="text-[clamp(40px,6.6vw,88px)] font-extrabold leading-[1.02] tracking-[-0.035em]" aria-label={HEADLINE}>
            {words.map((w, i) => (
              <span key={i} aria-hidden className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <motion.span className="inline-block" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: wait + 0.1 + i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <p className="mb-9 mt-7 max-w-[30em] text-lg text-muted">Where creative thinking meets intelligent technology. We design and develop digital experiences that help ambitious brands move forward.</p>
          <div className="flex flex-wrap gap-3"><Button href="/work">Explore our work</Button><Button href="/contact" variant="primary">Start a project</Button></div>
        </div>
        <Parallax distance={28}><HeroVisual /></Parallax>
      </div>
    </section>
  );
}
