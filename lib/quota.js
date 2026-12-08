// Server-side limits for the *live* AI: N questions per visitor per day + a global daily cap.
// Visitors are tracked with a signed cookie (tamper-proof) plus an IP backstop for people who clear cookies.
// In-memory counters reset on restart/cold start; for production on serverless use a shared store (Upstash/Vercel KV).
import crypto from 'node:crypto';

const COOKIE = 'ayas_q';
const secret = process.env.CHAT_SECRET || crypto.randomBytes(32).toString('hex');
const ipUsage = new Map(); // ip -> { day, count }
const globalUsage = { day: '', count: 0 };

const int = (v, d) => (Number.isFinite(parseInt(v, 10)) ? parseInt(v, 10) : d);
const today = () => new Date().toISOString().slice(0, 10);
const sign = (v) => crypto.createHmac('sha256', secret).update(v).digest('base64url');

export const limits = () => ({
  perVisitor: int(process.env.CHAT_LIMIT_PER_VISITOR, 3),
  dailyCap: int(process.env.CHAT_DAILY_CAP, 40),
});

export const clientIp = (req) => req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anon';

function cookieCount(req, day) {
  const raw = req.headers.get('cookie')?.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  if (!raw) return 0;
  const [d, count, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (d !== day || !/^\d+$/.test(count || '') || !sig) return 0;
  const expected = Buffer.from(sign(`${d}.${count}`));
  const given = Buffer.from(sig);
  return expected.length === given.length && crypto.timingSafeEqual(expected, given) ? parseInt(count, 10) : 0;
}

export function checkQuota(req) {
  const { perVisitor, dailyCap } = limits();
  const day = today();
  const ip = clientIp(req);
  const used = cookieCount(req, day);
  const ipRec = ipUsage.get(ip);
  const ipUsed = ipRec?.day === day ? ipRec.count : 0;
  if (globalUsage.day !== day) Object.assign(globalUsage, { day, count: 0 });

  let state = 'ok';
  if (used >= perVisitor || ipUsed >= perVisitor * 3) state = 'visitor_limit';
  else if (globalUsage.count >= dailyCap) state = 'global_cap';

  return { state, limit: perVisitor, remaining: state === 'ok' ? perVisitor - used : 0, used, ip, day };
}

// Call once a live answer is actually going to be served. Returns the Set-Cookie header value.
export function charge(q) {
  const ipRec = ipUsage.get(q.ip);
  ipUsage.set(q.ip, { day: q.day, count: (ipRec?.day === q.day ? ipRec.count : 0) + 1 });
  if (ipUsage.size > 5000) ipUsage.clear();
  globalUsage.count += 1;
  const next = q.used + 1;
  const value = `${q.day}.${next}.${sign(`${q.day}.${next}`)}`;
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return `${COOKIE}=${value}; Path=/; Max-Age=86400; HttpOnly; SameSite=Lax${secure}`;
}

export function usageSnapshot() {
  const { dailyCap } = limits();
  const count = globalUsage.day === today() ? globalUsage.count : 0;
  return { liveQuestions: count, dailyCap };
}
