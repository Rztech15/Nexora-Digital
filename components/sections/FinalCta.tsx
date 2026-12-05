import { Button } from "@/components/ui/Button";
import { ScrollScale } from "@/components/ui/ScrollScale";
import { CtaVisual } from "./CtaVisual";

export function FinalCta() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <ScrollScale className="glass glow-border relative overflow-hidden rounded-[32px] px-7 py-14 md:px-12 md:py-[72px]">
          <h2 className="mb-8 max-w-[12em] text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">Have an idea? Let’s build something remarkable.</h2>
          <Button href="/contact" variant="primary" className="relative z-10">Start your project</Button>
          <CtaVisual />
        </ScrollScale>
      </div>
    </section>
  );
}
