import { NextResponse } from "next/server";
import { z } from "zod";
import { isRateLimited } from "@/lib/rate-limit";
import { buildSystemPrompt } from "@/lib/assistant-knowledge";

export const runtime = "nodejs";

const schema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(600) })).min(1).max(12),
});

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return fail("The assistant isn’t configured yet. Please use the contact form.", 503);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(`chat:${ip}`, 20, 10 * 60_000)) return fail("You’re sending messages quickly. Please wait a few minutes.", 429);

  let raw: unknown;
  try { raw = await req.json(); } catch { return fail("Invalid request.", 400); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return fail("Invalid message.", 422);

  const messages = [...parsed.data.messages];
  while (messages[0]?.role === "assistant") messages.shift(); // the API requires a user message first
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") return fail("Invalid message.", 422);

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
