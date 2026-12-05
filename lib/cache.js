// Small in-memory answer cache for repeated first-turn questions (saves free-tier quota).
const store = new Map();
const TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 200;

export const normalize = (q) =>
  q.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();

export function getCached(question) {
  const key = normalize(question);
  const hit = store.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > TTL_MS) {
    store.delete(key);
    return null;
  }
  return hit.text;
}

export function setCached(question, text) {
  const key = normalize(question);
  if (!key || !text?.trim()) return;
  if (store.size >= MAX_ENTRIES) store.delete(store.keys().next().value);
  store.set(key, { text: text.trim(), at: Date.now() });
}
