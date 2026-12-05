import type { Project } from "@/lib/projects";
import { Button } from "@/components/ui/Button";
import { Tilt } from "@/components/ui/Tilt";
import { ProjectShot } from "./ProjectShot";

/** `row` puts the preview beside the text on desktop; `large` sets an editorial-size title. */
export function ProjectCard({ p, layout = "stack", large = false }: { p: Project; layout?: "stack" | "row"; large?: boolean }) {
  const row = layout === "row";
  return (
    <Tilt className="h-full rounded-3xl" max={row ? 2 : 4}>
      <article data-cursor="View" className={`group flex h-full overflow-hidden rounded-3xl glass glow-border transition-colors hover:border-accent ${row ? "flex-col md:flex-row" : "flex-col"}`}>
        <ProjectShot
          slug={p.slug}
          title={p.title}
          className={row ? "min-h-[260px] aspect-auto! md:min-h-[380px] md:w-[58%] md:border-b-0 md:border-r" : "min-h-[240px] flex-1 aspect-auto!"}
        />
        <div className={`p-6 md:p-8 ${row ? "flex flex-col justify-end md:w-[42%]" : ""}`}>
          <p className="text-[13px] text-muted">{p.category} · Concept</p>
          <h3 className={`mb-3 mt-2 font-extrabold leading-[1.02] tracking-tight ${large || row ? "text-4xl md:text-5xl" : "text-[28px]"}`}>{p.title}</h3>
          <p className="max-w-[28em] text-[15px] text-muted">{p.text}</p>
          <ul className="my-5 flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">{t}</li>)}</ul>
          <Button href={`/work/${p.slug}`}>View project</Button>
        </div>
      </article>
    </Tilt>
  );
}
