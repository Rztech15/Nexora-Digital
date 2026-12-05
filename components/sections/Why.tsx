import { WHY } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "./SectionHead";

export function Why() {
  return (
    <section className="border-y border-line bg-soft py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionHead title="Why businesses choose Nexora." />
        <Reveal><ul className="grid border-t border-line md:grid-cols-4">
          {WHY.map(([t, d]) => <li key={t} className="border-b border-line py-7 pr-6 md:border-b-0"><h3 className="mb-2 text-xl font-bold">{t}</h3><p className="text-[15px] text-muted">{d}</p></li>)}
        </ul></Reveal>
      </div>
    </section>
  );
}
