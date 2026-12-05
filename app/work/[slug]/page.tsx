import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { PROJECTS, getProject } from "@/lib/projects";
import { ProjectShot } from "@/components/portfolio/ProjectShot";
import { Reveal } from "@/components/ui/Reveal";
import { NextProject } from "@/components/portfolio/NextProject";
import { FinalCta } from "@/components/sections/FinalCta";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return PROJECTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.title} (concept)`, description: p.overview, openGraph: { title: `${p.title} | Nexora Digital concept`, description: p.text } };
}

const h = "mb-3 font-heading text-sm font-bold text-accent";

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <main>
      <header className="py-14 md:py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <Link href="/work" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"><ArrowLeft size={16} aria-hidden /> All work</Link>
          <p className="text-sm text-muted">{p.category}</p>
          <h1 className="mt-2 text-6xl font-extrabold leading-[1] tracking-[-0.04em] sm:text-7xl lg:text-[120px]">{p.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{p.overview}</p>
          <p className="mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-line bg-soft p-4 text-sm text-muted"><Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />This is a fictional concept project created by Nexora Digital to demonstrate our approach. It is not real client work.</p>
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-6"><ProjectShot slug={p.slug} title={p.title} className="rounded-3xl border aspect-[16/9]" /></div>

      <section className="py-20" aria-label="Project details">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-6 md:grid-cols-2 lg:gap-20">
          <Reveal><h2 className={h}>Problem</h2><p className="text-lg">{p.problem}</p></Reveal>
          <Reveal delay={0.05}><h2 className={h}>Objectives</h2><ul className="space-y-2">{p.objectives.map((o) => <li key={o} className="flex gap-2.5"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />{o}</li>)}</ul></Reveal>
          <Reveal><h2 className={h}>Design approach</h2><p className="text-muted">{p.approach}</p></Reveal>
          <Reveal delay={0.05}><h2 className={h}>Solution</h2><p className="text-muted">{p.solution}</p></Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-soft py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <h2 className={h}>Technology stack</h2>
          <ul className="mb-14 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border border-line bg-white px-4 py-2 text-sm">{t}</li>)}</ul>
          <h2 className={h}>Visual showcase</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {p.showcase.map(([cap, desc], i) => (
              <li key={cap} className="group overflow-hidden rounded-3xl border border-line bg-white">
                <ProjectShot slug={p.slug} title={`${p.title} — ${cap}`} variant={i} />
                <div className="p-5"><h3 className="font-bold">{cap}</h3><p className="mt-1 text-sm text-muted">{desc}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <NextProject p={next} />
      <FinalCta />
    </main>
  );
}
