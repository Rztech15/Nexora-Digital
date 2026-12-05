import { PROCESS } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "./SectionHead";

export function Process() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead title="Our process.">Four deliberate stages, each concluding with a review.</SectionHead>
        <Reveal><ol className="grid gap-8 md:grid-cols-4 md:gap-0">
          {PROCESS.map(([t, d], i) => (
            <li key={t} className="relative border-t-2 border-line pr-6 pt-8">
              <span className="absolute -top-3.5 left-0 bg-white pr-3 font-heading text-xl font-extrabold text-accent">0{i + 1}</span>
              <h3 className="mb-2 text-[22px] font-bold">{t}</h3><p className="text-[15px] text-muted">{d}</p>
            </li>
          ))}
        </ol></Reveal>
      </div>
    </section>
  );
}
