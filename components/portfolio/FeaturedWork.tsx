import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { ProjectCard } from "./ProjectCard";

// Editorial composition: large lead project, narrower second, full-width third.
const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-12"];

export function FeaturedWork() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead title="Selected work.">Three concept projects that demonstrate our approach to design and engineering.</SectionHead>
        <div className="grid gap-5 md:grid-cols-12">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className={SPANS[i] ?? "md:col-span-6"}>
              <ProjectCard p={p} large={i === 0} layout={i === 2 ? "row" : "stack"} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 rounded-r-xl border-l-[3px] border-accent bg-soft px-4 py-3.5 text-sm text-muted">Lumora, Finova and Forma are fictional concept projects created to demonstrate our approach. They do not represent real client engagements. <Link href="/work" className="font-semibold text-accent">See all concepts</Link></p>
      </div>
    </section>
  );
}
