import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Nexora Digital home" className={`flex items-center gap-3 ${className}`}>
      <Image src="/images/nexora-icon.png" alt="" width={306} height={175} priority className="h-8 w-auto" />
      <span className="font-heading text-[17px] font-extrabold uppercase tracking-[0.14em]">Nexora</span>
    </Link>
  );
}
