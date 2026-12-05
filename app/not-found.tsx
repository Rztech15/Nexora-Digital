import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[1180px] px-6 py-28">
      <p className="font-heading text-sm font-bold text-accent">404</p>
      <h1 className="mt-3 max-w-[10em] text-5xl font-extrabold leading-[1.05] sm:text-7xl">This page could not be found.</h1>
      <p className="mb-9 mt-6 max-w-md text-lg text-muted">The link may be outdated or mistyped. Return home or explore our work.</p>
      <div className="flex flex-wrap gap-3"><Button href="/" variant="primary">Back to home</Button><Button href="/work">See our work</Button></div>
    </main>
  );
}
