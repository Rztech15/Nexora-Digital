import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectShot } from "./ProjectShot";

/** Large editorial hand-off to the next concept at the end of a project page. */
export function NextProject({ p }: { p: Project }) {
  return (
    <section className="py-16" aria-label="Next concept project">
      <div className="mx-auto max-w-[1180px] px-6">
        <Link href={`/work/${p.slug}`} data-cursor="Open" className="group relative block overflow-hidden rounded-[32px] border border-line">
          <ProjectShot slug={p.slug} title={p.title} className="min-h-[300px] aspect-[21/9]! border-b-0" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-ivory/95 via-ivory/70 to-transparent p-6 pt-24 md:p-10">
            <div>
              <p className="text-sm text-muted">Next concept</p>
              <span className="font-heading text-4xl font-extrabold tracking-tight md:text-6xl">{p.title}</span>
            </div>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:scale-110" aria-hidden><ArrowUpRight size={22} /></span>
          </div>
        </Link>
      </div>
    </section>
  );
}
