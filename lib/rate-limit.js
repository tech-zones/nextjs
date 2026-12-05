// Tiny in-memory limiter. Fine for a single instance; on serverless use Upstash/Redis for a shared limit.
const hits = new Map();

export function rateLimited(req, { windowMs = 60_000, max = 12, key = 'default' } = {}) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anon';
  const id = `${key}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(id) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(id, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}
