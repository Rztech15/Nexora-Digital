"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { OFFERS_BY_SERVICE, PACKAGES } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { Tilt } from "@/components/ui/Tilt";

export type OpenService = { id: string; title: string; service: string };

/** Dialog shown by a service card's "Learn more": the offers that apply to that service. */
export function ServiceOffers({ service, onClose }: { service: OpenService | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; prev?.focus(); };
  }, [service, onClose]);

  const offers = service ? OFFERS_BY_SERVICE[service.id].map((id) => PACKAGES.find((p) => p.id === id)!).filter(Boolean) : [];

  return (
    <AnimatePresence>
      {service && (
        <motion.div key="offers" data-lenis-prevent className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-black/60 p-4 backdrop-blur-sm sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="offers-title" onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }} className="glass relative mx-auto my-6 max-w-4xl rounded-[28px] p-6 sm:p-10">
            <button ref={closeRef} onClick={onClose} aria-label="Close offers" className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-accent"><X size={18} /></button>
            <h2 id="offers-title" className="pr-12 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Offers for {service.title}</h2>
            <p className="mt-3 max-w-xl text-muted">Choose a starting point. The final investment depends on your scope and is confirmed in writing before work begins.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {offers.map((p) => (
                <Tilt key={p.id} className="h-full rounded-3xl" max={4}>
                  <div className={`glass glow-border flex h-full flex-col rounded-3xl p-6 ${p.recommended ? "ring-1 ring-accent" : ""}`}>
                    <h3 className="font-heading text-lg font-bold">{p.name}</h3>
                    {p.custom ? (<><p className="mt-4 text-sm text-muted">Pricing</p><p className="font-heading text-3xl font-extrabold tracking-tight">Custom quote</p><p className="text-sm text-muted">Priced per project</p></>) : (<><p className="mt-4 text-sm text-muted">Starting from</p><p className="font-heading text-3xl font-extrabold tracking-tight">PKR {p.pkr}</p><p className="text-sm text-muted">approx. ${p.usd} USD</p></>)}
                    <ul className="my-5 flex-1 space-y-2">{p.includes.slice(0, 4).map((x) => <li key={x} className="flex gap-2 text-sm"><Check size={16} aria-hidden className="mt-0.5 shrink-0 text-accent" />{x}</li>)}</ul>
                    <Button href={`/contact?service=${encodeURIComponent(p.service)}`} variant="primary">Request a quote</Button>
                  </div>
                </Tilt>
              ))}
              <Tilt className="h-full rounded-3xl" max={4}>
                <div className="glass glow-border flex h-full flex-col rounded-3xl p-6">
                  <h3 className="font-heading text-lg font-bold">Custom quote</h3>
                  <p className="mt-4 flex-1 text-[15px] text-muted">Need something specific? Tell us what you require and we will prepare a tailored proposal.</p>
                  <div className="mt-5"><Button href={`/contact?service=${encodeURIComponent(service.service)}`}>Request a quote</Button></div>
                </div>
              </Tilt>
            </div>
            <Link href={`/services#${service.id}`} className="mt-8 inline-block font-heading text-sm font-bold text-accent underline-offset-4 hover:underline">See full service details</Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
