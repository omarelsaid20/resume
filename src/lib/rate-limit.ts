/**
 * Dependency-free per-IP sliding window.
 *
 * Note: this lives in the memory of a single server instance, so it resets on a
 * cold start and is not shared across serverless instances. That is a deliberate
 * tradeoff for a portfolio site — it stops casual abuse of a public, paid
 * endpoint without pulling in Redis.
 */

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

type Limit = { windowMs: number; max: number };

const CHAT_LIMITS: readonly Limit[] = [
  { windowMs: MINUTE, max: 10 },
  { windowMs: HOUR, max: 40 },
];

/** How long hits are remembered, so no limit may use a longer window. */
const LONGEST_WINDOW = HOUR;

const hits = new Map<string, number[]>();

export type RateLimitResult = { ok: true } | { ok: false; retryAfter: number };

export function checkRateLimit(key: string, limits = CHAT_LIMITS): RateLimitResult {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < LONGEST_WINDOW);

  for (const { windowMs, max } of limits) {
    const inWindow = recent.filter((time) => now - time < windowMs);
    if (inWindow.length >= max) {
      hits.set(key, recent);
      const oldest = inWindow[0];
      return { ok: false, retryAfter: Math.ceil((windowMs - (now - oldest)) / 1000) };
    }
  }

  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing unbounded across long-lived instances.
  if (hits.size > 5_000) {
    for (const [oldKey, times] of hits) {
      if (times.every((time) => now - time >= LONGEST_WINDOW)) hits.delete(oldKey);
    }
  }

  return { ok: true };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
