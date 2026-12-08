// Owner-only: read or change the live-AI mode.
//   curl -H "Authorization: Bearer $ADMIN_TOKEN" https://your-site/api/admin/ai-mode
//   curl -X POST -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" -d '{"mode":"off"}' https://your-site/api/admin/ai-mode
import { setMode, status } from '@/lib/ai-mode';
import { rateLimited } from '@/lib/rate-limit';
import crypto from 'node:crypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const sha = (v) => crypto.createHash('sha256').update(String(v)).digest();
const NO_STORE = { 'Cache-Control': 'no-store' };

function guard(request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return Response.json({ error: 'Admin is disabled. Set ADMIN_TOKEN on the server.' }, { status: 503, headers: NO_STORE });
  if (rateLimited(request, { key: 'admin', max: 20 })) return Response.json({ error: 'Too many attempts.' }, { status: 429, headers: NO_STORE });
  const given = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!crypto.timingSafeEqual(sha(given), sha(token))) return Response.json({ error: 'Unauthorized.' }, { status: 401, headers: NO_STORE });
  return null;
}

export function GET(request) {
  return guard(request) ?? Response.json(status(), { headers: NO_STORE });
}

export async function POST(request) {
  const denied = guard(request);
  if (denied) return denied;
  try {
    const { mode } = await request.json();
    setMode(mode);
  } catch (err) {
    return Response.json({ error: err.message || 'Invalid request.' }, { status: 400, headers: NO_STORE });
  }
  return Response.json(status(), { headers: NO_STORE });
}
