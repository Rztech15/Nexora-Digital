"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);

  const active = NAV.find((n) => (n.href === "/" ? path === "/" : path.startsWith(n.href)))?.href ?? null;
  const shown = hover ?? active; // the blue indicator follows hover and focus, then rests on the current page

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex" onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active === n.href ? "page" : undefined} onMouseEnter={() => setHover(n.href)} onFocus={() => setHover(n.href)} className={`relative py-1 text-[15px] font-medium transition-colors ${shown === n.href ? "text-ink" : "text-muted"}`}>
              {n.label}
              {shown === n.href && <motion.span layoutId="nav-indicator" aria-hidden className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            </Link>
          ))}
        </nav>
        <Button href="/contact" variant="primary" className="hidden !px-5 !py-2.5 md:inline-flex">Let’s talk</Button>
        <button className="grid size-11 place-items-center rounded-xl border border-line md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="border-t border-line bg-white px-6 pb-6 pt-2 md:hidden">
            {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={active === n.href ? "page" : undefined} className={`block py-3 text-lg font-medium ${active === n.href ? "text-accent" : ""}`}>{n.label}</Link>)}
            <Button href="/contact" variant="primary" className="mt-3 w-full">Let’s talk</Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
