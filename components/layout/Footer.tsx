import Link from "next/link";
import { CONTACT_EMAIL, NAV } from "@/lib/site";
import { Logo } from "./Logo";

const col = "mb-3 font-heading text-[15px] font-bold";
const link = "text-[15px] text-muted transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pb-10 pt-16">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-[15px] text-muted">Ideas into digital experiences. A creative digital agency concept.</p>
          </div>
          <div><h2 className={col}>Navigate</h2><ul className="space-y-2">{NAV.map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}</ul></div>
          <div><h2 className={col}>Services</h2><ul className="space-y-2">{["Web development", "UI/UX design", "AI solutions", "Branding"].map((s) => <li key={s}><Link className={link} href="/services">{s}</Link></li>)}</ul></div>
          <div><h2 className={col}>Contact</h2><ul className="space-y-2"><li><a className={link} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li><li><Link className={link} href="/contact">Send a message</Link></li></ul>
            {/* Add social links here once real profiles exist. */}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-muted">
          <span>© {new Date().getFullYear()} Nexora Digital. All rights reserved.</span>
          <span className="flex gap-4"><Link href="/privacy" className="hover:text-accent">Privacy</Link><Link href="/terms" className="hover:text-accent">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
