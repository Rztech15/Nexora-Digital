"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Send, X } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING = "Hello, I’m the Nexora assistant. Ask me about our services, pricing or how a project works.";
const SUGGESTIONS = ["What services do you offer?", "How much does a website cost?", "How does a project work?"];

function ChatIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z" />
      <path d="M12 8.2l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Floating AI assistant. Answers come from /api/chat, grounded in the site's own service and pricing data. */
export function ChatAssistant({ devNotice = false }: { devNotice?: boolean }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: GREETING }, ...(devNotice ? [{ role: "assistant" as const, content: "Setup note (only shown in development): add ANTHROPIC_API_KEY to .env.local to enable answers." }] : [])]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [msgs, loading, open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next); setInput(""); setLoading(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.filter((m, i) => !(m.role === "assistant" && i < 2 && m.content !== "")).slice(-12) }) });
      const data = (await res.json()) as { ok: boolean; reply?: string; error?: string };
      setMsgs((m) => [...m, { role: "assistant", content: data.ok && data.reply ? data.reply : data.error ?? "Something went wrong. Please use the contact form." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Network error. Please check your connection and try again." }]);
    } finally { setLoading(false); }
  }
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void send(input); };
  const started = msgs.some((m) => m.role === "user");

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label="Nexora assistant" initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.97 }} transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }} className="glass fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] right-4 z-[70] flex h-[min(560px,calc(100dvh-8rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl">
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <span className="grid size-9 place-items-center rounded-full bg-accent text-white"><ChatIcon size={18} /></span>
              <div className="flex-1"><p className="font-heading text-[15px] font-bold leading-tight">Nexora Assistant</p><p className="flex items-center gap-1.5 text-xs text-muted"><i className="block size-1.5 rounded-full bg-emerald-400" />AI · replies instantly</p></div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="grid size-9 place-items-center rounded-full border border-line hover:border-accent"><X size={16} /></button>
            </div>
            <div data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-4" aria-live="polite">
              {msgs.map((m, i) => (
                <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${m.role === "user" ? "ml-auto bg-accent text-white" : "bg-ink/10 text-ink"}`}>{m.content}</p>
              ))}
              {loading && <p className="w-fit animate-pulse rounded-2xl bg-ink/10 px-4 py-2.5 text-[15px] text-muted">Typing…</p>}
              {!started && <div className="flex flex-wrap gap-2 pt-1">{SUGGESTIONS.map((s) => <button key={s} onClick={() => void send(s)} className="rounded-full border border-line px-3 py-1.5 text-sm transition-colors hover:border-accent">{s}</button>)}</div>}
              <div ref={endRef} />
            </div>
            <form onSubmit={onSubmit} className="border-t border-line p-3">
              <div className="flex items-center gap-2">
                <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={600} placeholder="Ask a question…" aria-label="Your question" className="min-w-0 flex-1 rounded-full border border-line bg-transparent px-4 py-2.5 text-[15px] placeholder:text-muted focus:border-accent focus:outline-none" />
                <button type="submit" disabled={loading || !input.trim()} aria-label="Send" className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-white disabled:opacity-50"><Send size={16} /></button>
              </div>
              <p className="mt-2 px-1 text-[11px] text-muted">AI assistant; answers may be imperfect. For quotes, use the <Link href="/contact" className="underline">contact form</Link>.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close Nexora assistant" : "Open Nexora assistant"} aria-expanded={open} className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-4 z-[70] grid size-14 place-items-center rounded-full bg-accent text-white shadow-[0_10px_30px_-8px_rgba(255,255,255,0.35)] transition-transform duration-300 hover:scale-105">
        {open ? <X size={24} /> : <ChatIcon />}
      </button>
    </>
  );
}
