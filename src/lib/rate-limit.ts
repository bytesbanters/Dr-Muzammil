/** Minimal in-memory, per-IP sliding-window rate limiter for public POST
 * endpoints. Good enough for a single-instance/low-traffic clinic site;
 * resets on server restart and does not coordinate across serverless
 * instances — acceptable tradeoff to avoid an extra Redis dependency. */

const buckets = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) || []).filter((t) => now - t < windowMs);

  if (timestamps.length >= limit) {
    buckets.set(key, timestamps);
    return false;
  }

  timestamps.push(now);
  buckets.set(key, timestamps);
  return true;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}
