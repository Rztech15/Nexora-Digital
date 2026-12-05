export type ContactResponse = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string[]> };
