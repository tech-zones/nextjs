'use client';
import { useState } from 'react';

const API = '/api/admin/ai-mode';

export default function AdminPanel() {
  const [token, setToken] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function call(method, body) {
    setBusy(true);
    setError('');
    try {
      const res = await fetch(API, {
        method,
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Request failed');
      setData(json);
    } catch (err) {
      setData(null);
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const row = (label, value) => (
    <div className="flex justify-between gap-4 border-b border-white/5 py-2 text-sm">
      <dt className="text-slate-400">{label}</dt>
      <dd className="text-right font-mono text-slate-200">{value}</dd>
    </div>
  );

  return (
    <div className="mt-6 space-y-5">
      <form onSubmit={(e) => { e.preventDefault(); call('GET'); }} className="glass flex gap-2 p-3">
        <input
          type="password"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Admin token"
          aria-label="Admin token"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-xl bg-transparent px-3 text-sm text-white outline-none placeholder:text-slate-500"
        />
        <button className="btn-primary !py-2" disabled={busy || !token}>Check status</button>
      </form>

      {error && <p className="text-sm text-rose-300">{error}</p>}

      {data && (
        <div className="glass p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400">Current mode</p>
              <p className={`font-display text-3xl font-bold ${data.live ? 'text-emerald-300' : 'text-amber-300'}`}>
                {data.mode === 'on' ? 'ON' : 'OFF'}{data.mode === 'on' && !data.live ? ' (no API key)' : ''}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="btn-primary !py-2" disabled={busy} onClick={() => call('POST', { mode: 'on' })}>Turn on</button>
              <button className="btn-ghost !py-2" disabled={busy} onClick={() => call('POST', { mode: 'off' })}>Turn off</button>
            </div>
          </div>
          <dl>
            {row('Mode set by', data.modeSource)}
            {row('Provider', data.provider || 'none (preview mode)')}
            {row('Models', data.models.join(', ') || 'n/a')}
            {row('Last model that answered', data.lastLive?.model || 'no live answer yet')}
            {data.lastLive?.promptTokens != null && row('Last request tokens', `${data.lastLive.promptTokens} in / ${data.lastLive.completionTokens ?? '?'} out`)}
            {row('Answers today', ['live', 'kb', 'chip', 'cached', 'preview'].map((k) => `${{ live: 'LLM', kb: 'KB', chip: 'chips', cached: 'cache', preview: 'preview' }[k]} ${data.answersToday?.[k] ?? 0}`).join(' · '))}
            {row('Per-visitor limit', `${data.limits.perVisitor} / day`)}
            {row('Live questions today', `${data.usageToday.liveQuestions} / ${data.usageToday.dailyCap}`)}
          </dl>
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-xs text-slate-500">Off = instant, cached and preview answers only. No model calls.</p>
            <button className="text-xs text-cyan-300 underline" disabled={busy} onClick={() => call('POST', { mode: 'reset' })}>Use AI_MODE from env</button>
          </div>
        </div>
      )}
    </div>
  );
}
