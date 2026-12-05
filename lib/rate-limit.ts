// Best-effort in-memory limiter. On serverless it resets per instance;
// use Upstash/Vercel KV for strict limits in production.
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, max = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}
