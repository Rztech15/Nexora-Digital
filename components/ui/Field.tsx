import type { ReactNode } from "react";

export function Field({ label, error, optional, htmlFor, children }: { label: string; error?: string; optional?: boolean; htmlFor: string; children: ReactNode }) {
  return (
    <div className="group/field flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-muted transition-colors group-focus-within/field:text-accent">
        {label} {optional && <span className="font-normal">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${htmlFor}-error`} role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

// Underline inputs: the line thickens and turns blue on focus (visible, not just a color shift).
export const inputClass =
  "w-full rounded-none border-0 border-b border-platinum bg-transparent px-0 py-3 text-lg transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:border-accent focus:shadow-[0_1px_0_0_var(--color-accent)] focus:outline-none aria-[invalid=true]:border-red-500";
