// Minimal OpenRouter client (OpenAI-compatible, streaming). No SDK needed.
// OPENROUTER_MODELS is a comma-separated fallback chain. "openrouter/free" lets OpenRouter pick any available free model.
const BASE = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';

// Answer cap. Keep some headroom: reasoning models count their hidden thinking toward this limit.
const maxTokens = () => Number.parseInt(process.env.CHAT_MAX_TOKENS ?? '350', 10) || 350;

export const modelChain = () =>
  (process.env.OPENROUTER_MODELS || 'openrouter/free').split(',').map((m) => m.trim()).filter(Boolean);

// Opens a streaming completion, trying each model until one accepts. Returns { model, body } or null.
export async function openStream(messages, signal) {
  for (const model of modelChain()) {
    try {
      const res = await fetch(`${BASE}/chat/completions`, {
        method: 'POST',
        signal,
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
          'X-Title': 'Ayas Portfolio',
        },
        body: JSON.stringify({ model, messages, stream: true, max_tokens: maxTokens(), temperature: 0.4 }),
      });
      if (res.ok && res.body) return { model, body: res.body };
      await res.body?.cancel(); // 429 / 402 / 404 / 5xx -> try the next model
    } catch (err) {
      if (signal?.aborted) throw err;
    }
  }
  return null;
}

// Yields text chunks from an OpenAI-style SSE stream.
// hooks.onModel(name): the model that actually answered (matters for the "openrouter/free" router).
// hooks.onUsage({ prompt_tokens, completion_tokens }): token counts, when the provider reports them.
export async function* readText(body, hooks = {}) {
  let modelSeen = false;
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();
    for (const line of lines) {
      if (!line.startsWith('data:')) continue; // ignores ": OPENROUTER PROCESSING" keep-alives
      const payload = line.slice(5).trim();
      if (payload === '[DONE]') return;
      let json;
      try {
        json = JSON.parse(payload);
      } catch {
        continue;
      }
      if (json.error) throw new Error(json.error.message || 'Upstream error');
      if (!modelSeen && json.model) {
        modelSeen = true;
        hooks.onModel?.(json.model);
      }
      if (json.usage) hooks.onUsage?.(json.usage);
      const text = json.choices?.[0]?.delta?.content;
      if (text) yield text;
    }
  }
}
