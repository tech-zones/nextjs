// Owner-controlled switch for the LIVE AI.
//   AI_MODE=on|off in the environment is the default; the admin page/API can override it at runtime.
// The runtime override lives in memory (globalThis, shared by all routes) and resets on restart/redeploy.
import { modelChain } from '@/lib/openrouter';
import { limits, usageSnapshot } from '@/lib/quota';

const state = (globalThis.__aiModeState ??= { override: null });
state.last ??= null; // { model, at, promptTokens, completionTokens }

// Daily counters: how each question was answered (shows how many calls the LLM was spared).
const stats = (globalThis.__aiStats ??= { day: '', counts: {} });
export function countAnswer(kind) {
  const day = new Date().toISOString().slice(0, 10);
  if (stats.day !== day) Object.assign(stats, { day, counts: {} });
  stats.counts[kind] = (stats.counts[kind] || 0) + 1;
}
const answersToday = () => {
  const day = new Date().toISOString().slice(0, 10);
  return stats.day === day ? { ...stats.counts } : {};
};

export function recordLive(patch) {
  state.last = { ...(state.last || {}), ...patch, at: new Date().toISOString() };
}

export const provider = () =>
  process.env.OPENROUTER_API_KEY ? 'openrouter' : process.env.ANTHROPIC_API_KEY ? 'anthropic' : null;

export const envMode = () => (String(process.env.AI_MODE ?? 'on').trim().toLowerCase() === 'off' ? 'off' : 'on');
export const currentMode = () => state.override ?? envMode();

// 'on' | 'off' | 'reset' (back to the environment default)
export function setMode(value) {
  if (value === 'on' || value === 'off') state.override = value;
  else if (value === 'reset') state.override = null;
  else throw new Error('mode must be "on", "off" or "reset"');
}

// True only when a provider key exists AND the switch is on.
export const isLive = () => Boolean(provider()) && currentMode() === 'on';

export function status() {
  const p = provider();
  return {
    mode: currentMode(),
    modeSource: state.override ? 'runtime override' : 'environment (AI_MODE)',
    live: isLive(),
    provider: p,
    keyConfigured: Boolean(p),
    models: p === 'openrouter' ? modelChain() : p === 'anthropic' ? [process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5'] : [],
    lastLive: state.last,
    answersToday: answersToday(),
    limits: limits(),
    usageToday: usageSnapshot(),
    note: p ? undefined : 'No API key configured: the chat runs in preview mode regardless of the switch.',
  };
}
