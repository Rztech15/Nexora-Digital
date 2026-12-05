import type { ServiceDetail } from "@/lib/services";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const label = "mb-3 font-heading text-sm font-bold text-accent";

export function ServiceSection({ s, tinted }: { s: ServiceDetail; tinted: boolean }) {
  return (
    <section id={s.id} className={`scroll-mt-20 border-b border-line py-20 ${tinted ? "bg-soft" : ""}`} aria-labelledby={`${s.id}-title`}>
      <Reveal className="mx-auto grid max-w-[1180px] gap-10 px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${s.id}-title`} className="text-3xl font-extrabold leading-[1.1] sm:text-4xl">{s.title}</h2>
          <p className="mb-7 mt-4 max-w-md text-muted">{s.summary}</p>
          <Button href={`/contact?service=${encodeURIComponent(s.title)}`} variant="primary">Discuss this service</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl glass p-6 sm:col-span-2">
            <h3 className={label}>Key deliverables</h3>
            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {s.deliverables.map((d) => <li key={d} className="flex gap-2.5 text-[15px]"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />{d}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl glass p-6"><h3 className={label}>Best suited for</h3><p className="text-[15px] text-muted">{s.suitedFor}</p></div>
          <div className="rounded-3xl glass p-6"><h3 className={label}>Technology and approach</h3><p className="text-[15px] text-muted">{s.approach}</p></div>
        </div>
      </Reveal>
    </section>
  );
}
