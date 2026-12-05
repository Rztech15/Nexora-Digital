"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-[1180px] px-6 py-28">
      <h1 className="max-w-[12em] text-5xl font-extrabold leading-[1.05] sm:text-6xl">Something went wrong.</h1>
      <p className="mb-8 mt-5 max-w-md text-lg text-muted">Please try again. If it keeps happening, contact us by email.</p>
      <button onClick={reset} className="rounded-full bg-accent px-7 py-3.5 font-heading font-bold text-white">Try again</button>
    </main>
  );
}
