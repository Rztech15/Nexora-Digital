"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { BUDGETS, SERVICES, contactSchema, type ContactInput } from "@/lib/contact-schema";
import { Field, inputClass } from "@/components/ui/Field";
import type { ContactResponse } from "@/types/contact";

type Status = { state: "idle" } | { state: "success" } | { state: "error"; message: string };

export function ContactForm({ defaultService }: { defaultService?: ContactInput["service"] }) {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { startedAt: startedAt.current, website: "", service: defaultService },
  });

  async function onSubmit(values: ContactInput) {
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = (await res.json()) as ContactResponse;
      if (data.ok) {
        setStatus({ state: "success" });
        reset({ startedAt: Date.now(), website: "" });
        return;
      }
      if (data.fieldErrors) {
        for (const [k, msgs] of Object.entries(data.fieldErrors)) setError(k as keyof ContactInput, { message: msgs?.[0] });
      }
      setStatus({ state: "error", message: data.error });
    } catch {
      setStatus({ state: "error", message: "Network error. Check your connection and try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-3xl border border-line bg-soft p-10">
        <CheckCircle2 className="mb-4 text-accent" size={32} aria-hidden />
        <h2 className="text-3xl font-extrabold">Message sent</h2>
        <p className="mt-3 text-muted">Thank you for reaching out. We will respond to your email shortly.</p>
        <button onClick={() => setStatus({ state: "idle" })} className="mt-6 font-semibold text-accent">Send another message</button>
      </div>
    );
  }

  const err = (k: keyof ContactInput) => errors[k]?.message as string | undefined;
  const aria = (k: keyof ContactInput) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={err("name")}><input id="name" autoComplete="name" className={inputClass} {...aria("name")} {...register("name")} /></Field>
        <Field label="Email address" htmlFor="email" error={err("email")}><input id="email" type="email" autoComplete="email" className={inputClass} {...aria("email")} {...register("email")} /></Field>
      </div>
      <Field label="Company name" htmlFor="company" optional error={err("company")}><input id="company" autoComplete="organization" className={inputClass} {...register("company")} /></Field>
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Service required" htmlFor="service" error={err("service")}>
          <select id="service" defaultValue={defaultService ?? ""} className={inputClass} {...aria("service")} {...register("service")}>
            <option value="" disabled>Choose a service</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Project budget" htmlFor="budget" optional error={err("budget")}>
          <select id="budget" defaultValue="" className={inputClass} {...register("budget")}>
            <option value="">Select a range</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Project description" htmlFor="message" error={err("message")}>
        <textarea id="message" rows={5} className={inputClass} {...aria("message")} {...register("message")} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />

      {status.state === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden /> {status.message}
        </p>
      )}
      <button type="submit" disabled={isSubmitting} className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-4 font-heading font-bold text-white transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(255,255,255,0.25)] disabled:opacity-60 sm:w-fit">
        <span aria-hidden className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0" />
        <span className="relative flex items-center gap-3">
          {isSubmitting ? <Loader2 className="animate-spin" size={18} aria-hidden /> : null}
          {isSubmitting ? "Sending…" : "Send message"}
          {!isSubmitting && <ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />}
        </span>
      </button>
    </form>
  );
}
