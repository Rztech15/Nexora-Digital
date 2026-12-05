import { NextResponse } from "next/server";
import { z } from "zod";
import { isRateLimited } from "@/lib/rate-limit";
import { buildSystemPrompt } from "@/lib/assistant-knowledge";
import { PACKAGES } from "@/lib/pricing";
import { SERVICE_DETAILS } from "@/lib/services";
import { PROCESS } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";
import { LIVE_PROJECTS } from "@/lib/live-projects";

export const runtime = "nodejs";

const schema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(600) })).min(1).max(12),
});

/** Used when no AI key is configured: simple keyword matching over the site's own data. */
function basicAnswer(question: string): string {
  const q = question.toLowerCase();
  const has = (...k: string[]) => k.some((x) => q.includes(x));
  const more = "\n\nFor an exact quote or anything else, please use the contact form at /contact.";
  if (/^(hi|hello|hey|salam|assalam|aoa)\b/.test(q.trim())) return "Hello! You can ask me about our services, pricing, how a project works, or our work.";
  if (has("price", "pricing", "cost", "rate", "how much", "kitna", "kitne", "kimat", "qeemat", "paisa", "paise", "rupee", "pkr", "kharcha", "budget", "package", "charges"))
    return "Starting prices:\n" + PACKAGES.map((p) => `• ${p.name}: ${p.custom ? "custom quote" : `from PKR ${p.pkr}`}`).join("\n") + "\n\nPrices rise with the level of detail and features. Domain and hosting are billed separately." + more;
  if (has("process", "steps", "stages", "how does", "how do you work", "kaise", "timeline", "how long"))
    return "Our process:\n" + PROCESS.map(([t, d], i) => `${i + 1}. ${t}: ${d}`).join("\n") + more;
  if (has("work", "portfolio", "project", "example", "sample", "lumora", "finova", "forma", "stockflow", "finsight", "rz commerce"))
    return "Concept projects (fictional): " + PROJECTS.map((p) => p.title).join(", ") + ".\nLive projects (real): " + LIVE_PROJECTS.map((p) => p.title).join(", ") + ".\n\nYou can open them from the Work page.";
  if (has("service", "offer", "provide", "what do you do", "kya karte", "website", "web development", "design", "branding", "software", "logo"))
    return "We offer:\n" + SERVICE_DETAILS.map((s) => `• ${s.title}`).join("\n") + more;
  if (has("contact", "email", "hire", "quote", "start", "talk", "reach", "rabta", "order"))
    return "The quickest way to start is the contact form at /contact. Tell us about your project and we will respond by email.";
  return "I can help with our services, pricing, process and projects. Try asking, for example, “How much does a website cost?”" + more;
}

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(`chat:${ip}`, 20, 10 * 60_000)) return fail("You’re sending messages quickly. Please wait a few minutes.", 429);

  let raw: unknown;
  try { raw = await req.json(); } catch { return fail("Invalid request.", 400); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return fail("Invalid message.", 422);

  const messages = [...parsed.data.messages];
  while (messages[0]?.role === "assistant") messages.shift(); // the API requires a user message first
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") return fail("Invalid message.", 422);

  if (!key) return NextResponse.json({ ok: true, reply: basicAnswer(messages[messages.length - 1].content) });

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5", max_tokens: 400, system: buildSystemPrompt(), messages }),
    });
    if (!res.ok) { console.error("Assistant API error:", res.status, await res.text()); return fail("The assistant is unavailable right now. Please use the contact form.", 502); }
    const data = (await res.json()) as { content?: { type: string; text?: string }[] };
    const reply = (data.content ?? []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
    if (!reply) return fail("The assistant is unavailable right now. Please use the contact form.", 502);
    return NextResponse.json({ ok: true, reply });
  } catch (e) {
    console.error("Assistant request failed:", e);
    return fail("The assistant is unavailable right now. Please use the contact form.", 502);
  }
}
