import { FAQ } from "@/lib/site";
import { SectionHead } from "./SectionHead";

export function Faq() {
  return (
    <section className="border-y border-line bg-soft py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead title="Frequently asked questions." />
        <div className="max-w-3xl">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-bold">{q}<span aria-hidden className="text-2xl leading-none text-accent group-open:hidden">+</span><span aria-hidden className="hidden text-2xl leading-none text-accent group-open:inline">–</span></summary>
              <p className="mt-3 max-w-[40em] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
