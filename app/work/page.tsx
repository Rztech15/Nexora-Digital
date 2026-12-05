import type { Metadata } from "next";
import { WorkGallery } from "@/components/portfolio/WorkGallery";
import { LiveWork } from "@/components/portfolio/LiveWork";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Work",
  description: "Concept projects from Nexora Digital: an e-commerce store, a fintech dashboard and a creative business website.",
  openGraph: { title: "Work | Nexora Digital", description: "Fictional concept projects that demonstrate our design and development approach." },
};

export default function WorkPage() {
  return (
    <main>
      <header className="py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-6">
          <h1 className="max-w-[12em] text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">Concept work, crafted to a professional standard.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">The concept projects below are fictional demonstrations of our approach to design and development. Further down, you can explore real, working products.</p>
        </div>
      </header>
      <div className="mx-auto max-w-[1180px] px-6 pb-8"><WorkGallery /></div>
      <div className="mt-16"><LiveWork /></div>
      <FinalCta />
    </main>
  );
}
