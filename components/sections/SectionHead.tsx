import type { ReactNode } from "react";
import { StaggerHeading } from "@/components/ui/StaggerHeading";

export function SectionHead({ title, children, dark = false }: { title: string; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <StaggerHeading text={title} className="max-w-[14em] text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[56px]" />
      {children && <p className={`max-w-sm ${dark ? "text-white/65" : "text-muted"}`}>{children}</p>}
    </div>
  );
}
