import type { ReactNode } from "react";

export type LegalSection = { title: string; body: ReactNode };

export function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-5xl font-extrabold leading-[1.05] sm:text-6xl">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
      <p className="mt-8 text-lg text-muted">{intro}</p>
      {sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="mb-3 text-2xl font-bold">{s.title}</h2>
          <div className="space-y-3 text-muted">{s.body}</div>
        </section>
      ))}
    </main>
  );
}
