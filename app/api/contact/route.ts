import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { isRateLimited } from "@/lib/rate-limit";
import type { ContactResponse } from "@/types/contact";

export const runtime = "nodejs";

const json = (body: ContactResponse, status = 200) => NextResponse.json(body, { status });

export async function POST(req: Request) {
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_TO.");
    return json({ ok: false, error: "Email delivery isn’t configured yet. Please email us directly." }, 503);
  }

  // Resend's shared test sender works with no domain setup, but only delivers to the email you signed up with.
  const from = CONTACT_FROM || "Nexora Digital <onboarding@resend.dev>";

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) return json({ ok: false, error: "Too many requests. Try again in a few minutes." }, 429);

  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ ok: false, error: "Invalid request." }, 400); }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return json({ ok: false, error: "Check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors }, 422);
  }
  const d = parsed.data;

  // Bots: filled honeypot or submitted in under 3 seconds. Drop silently.
  if (d.website || Date.now() - d.startedAt < 3000) return json({ ok: true });

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from,
    to: CONTACT_TO,
    replyTo: d.email,
    subject: `New enquiry: ${d.service} — ${d.name}`,
    text: [`Name: ${d.name}`, `Email: ${d.email}`, `Company: ${d.company || "—"}`, `Service: ${d.service}`, `Budget: ${d.budget || "—"}`, "", d.message].join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return json({ ok: false, error: "We couldn’t send your message. Please try again or email us directly." }, 502);
  }
  return json({ ok: true });
}
