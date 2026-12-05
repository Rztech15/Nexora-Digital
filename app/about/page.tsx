import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About",
  description: "Nexora Digital is a creative digital agency concept focused on clear design, careful engineering and honest collaboration.",
  openGraph: { title: "About | Nexora Digital", description: "Our mission, philosophy and the values behind our work." },
};

const philosophy = [
  ["Begin with the objective", "Every decision, from layout to framework, traces back to what the project must achieve."],
  ["Pursue simplicity", "Clear structure and plain language outperform clever tricks. If something confuses people, it needs reworking."],
  ["Build to last", "Clean, well-documented code that your team can understand and extend long after launch."],
];
const values = [
  ["Clarity", "We explain our work, scope and trade-offs in plain terms."],
  ["Craft", "We obsess over typography, spacing and performance."],
  ["Integrity", "We say what is realistic and never overstate results."],
  ["Collaboration", "You see work in progress and help shape it."],
];
const approach = [
  ["Listen", "We start by understanding your goals and audience."],
  ["Shape", "We plan the structure and design before writing code."],
  ["Build", "We deliver in short stages so you can review early."],
  ["Support", "We hand over clearly and remain available for questions."],
];

function List({ items, cols = "md:grid-cols-2 lg:grid-cols-4" }: { items: string[][]; cols?: string }) {
  return (
    <ul className={`grid gap-4 ${cols}`}>
      {items.map(([t, d]) => (
        <li key={t} className="rounded-3xl border border-line bg-white p-6"><h3 className="mb-2 text-xl font-bold">{t}</h3><p className="text-[15px] text-muted">{d}</p></li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <main>
      <header className="border-b border-line py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-6">
          <h1 className="max-w-[13em] text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">Ideas into digital experiences.</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">Nexora Digital is a creative digital agency concept. We combine strategy, design and engineering to demonstrate how ambitious businesses can transform ideas into products that people enjoy using.</p>
          <p className="mt-4 max-w-2xl text-sm text-muted">This website presents Nexora as a concept agency; its showcase projects are fictional demonstrations.</p>
        </div>
      </header>

      <section className="py-20">
        <Reveal className="mx-auto grid max-w-[1180px] gap-6 px-6 md:grid-cols-2">
          <div className="rounded-3xl bg-ink p-8 text-white md:p-10"><h2 className="mb-3 font-heading text-sm font-bold text-[#8db2ff]">Mission</h2><p className="text-2xl font-bold leading-snug">To help businesses turn ideas into clear, fast and purposeful digital products.</p></div>
          <div className="rounded-3xl border border-line bg-soft p-8 md:p-10"><h2 className="mb-3 font-heading text-sm font-bold text-accent">Vision</h2><p className="text-2xl font-bold leading-snug">A web where thoughtful design and sound engineering are the standard, not a luxury.</p></div>
        </Reveal>
      </section>

      <section className="border-y border-line bg-soft py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <h2 className="mb-10 text-4xl font-extrabold sm:text-5xl">Our development philosophy.</h2>
          <Reveal><List items={philosophy} cols="md:grid-cols-3" /></Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <h2 className="mb-10 text-4xl font-extrabold sm:text-5xl">Our values.</h2>
          <Reveal><List items={values} /></Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-soft py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <h2 className="mb-3 text-4xl font-extrabold sm:text-5xl">How we work with you.</h2>
          <p className="mb-10 max-w-xl text-muted">A simple rhythm that keeps projects moving and keeps you informed.</p>
          <Reveal><List items={approach} /></Reveal>
          <div className="mt-10"><Button href="/services">See our services</Button></div>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
