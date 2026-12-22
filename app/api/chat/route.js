import { countAnswer, currentMode, isLive, provider, recordLive } from '@/lib/ai-mode';
import { matchKnowledge } from '@/lib/kb';
import { SUGGESTIONS } from '@/lib/suggestions';
import { getCached, normalize, setCached } from '@/lib/cache';
import { openStream, readText } from '@/lib/openrouter';
import {
  anthropicToolDefs,
  buildInlinePrompt,
  buildSystemPrompt,
  demoAnswer,
  instantAnswer,
  runTool,
} from '@/lib/portfolio';
import { charge, checkQuota } from '@/lib/quota';
import { rateLimited } from '@/lib/rate-limit';
import { personalData } from '@/utils/data/personal-data';
import Anthropic from '@anthropic-ai/sdk';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_MESSAGES = 12;
const MAX_CHARS = 1000;
const MAX_TOOL_ROUNDS = 4;
const encoder = new TextEncoder();

// Short "thinking" pause so answers don't pop in instantly. Random between MIN and MAX ms (default 2-3 s).
const MIN_DELAY = Number.parseInt(process.env.CHAT_MIN_DELAY_MS ?? '2000', 10);
const MAX_DELAY = Math.max(MIN_DELAY, Number.parseInt(process.env.CHAT_MAX_DELAY_MS ?? '3000', 10));
const makePacer = () => {
  const target = Date.now() + MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
  return () => new Promise((resolve) => setTimeout(resolve, Math.max(0, target - Date.now())));
};
const HEADERS = { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store' };
const instantSet = new Set(SUGGESTIONS.map(normalize));

const lines = (events, headers = {}) =>
  new Response(events.map((e) => JSON.stringify(e) + '\n').join(''), { headers: { ...HEADERS, ...headers } });

function sanitize(input) {
  if (!Array.isArray(input)) return [];
  const msgs = input
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .filter((m) => m.content)
    .slice(-MAX_MESSAGES);
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  return msgs;
}

async function runClaudeAgent(messages, send, signal) {
  const client = new Anthropic();
  const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
  const convo = [...messages];
  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const stream = client.messages.stream(
      { model, max_tokens: 700, system: buildSystemPrompt(), tools: anthropicToolDefs, messages: convo },
      { signal },
    );
    stream.on('text', (text) => send({ t: 'text', v: text }));
    const final = await stream.finalMessage();
    if (final.stop_reason !== 'tool_use') return;
    convo.push({ role: 'assistant', content: final.content });
    const results = [];
    for (const block of final.content) {
      if (block.type !== 'tool_use') continue;
      send({ t: 'tool', name: block.name });
      let content;
      try {
        content = JSON.stringify(runTool(block.name, block.input));
      } catch (err) {
        content = `Error: ${err.message}`;
      }
      results.push({ type: 'tool_result', tool_use_id: block.id, content });
    }
    convo.push({ role: 'user', content: results });
  }
}

// GET: lets the UI show "2 of 3 live questions left".
export function GET(request) {
  const q = checkQuota(request);
  return Response.json({ live: isLive(), mode: currentMode(), limit: q.limit, remaining: isLive() ? q.remaining : 0, showModel: process.env.CHAT_SHOW_MODEL === 'on' }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request) {
  if (rateLimited(request, { key: 'chat', max: 12 })) {
    return Response.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON.' }, { status: 400 });
  }
  const messages = sanitize(body?.messages);
  if (!messages.length || messages.at(-1).role !== 'user') {
    return Response.json({ error: 'Send at least one user message.' }, { status: 400 });
  }

  const pace = makePacer(); // starts the clock; real model latency counts toward the pause
  const question = messages.at(-1).content;
  const single = messages.length === 1;
  const live = isLive();
  const quota = checkQuota(request);
  const meta = (source, extra = {}) => ({
    t: 'meta', source, live, limit: quota.limit, remaining: live ? quota.remaining : 0, ...extra,
  });
  const preview = async (source, notice) => {
    const { text, used } = demoAnswer(question, { footer: false });
    countAnswer('preview');
    await pace();
    return lines([meta(source, notice ? { notice } : {}), ...used.map((name) => ({ t: 'tool', name })), { t: 'text', v: text }, { t: 'done' }]);
  };

  // 1) Pre-written answers for the suggestion chips: free, instant, no quota.
  if (single && instantSet.has(normalize(question))) {
    countAnswer('chip');
    await pace();
    return lines([meta('instant'), { t: 'text', v: instantAnswer(question).text }, { t: 'done' }]);
  }
  // 1b) Knowledge base (greetings and main points): free, instant, no quota, no LLM.
  // The live chip skips the pre-written answers; limits and the cache still apply.
  const kb = body.forceLive === true ? null : matchKnowledge(question);
  if (kb) {
    countAnswer('kb');
    await pace();
    return lines([meta('instant', { kb: kb.id }), { t: 'text', v: kb.answer }, { t: 'done' }]);
  }
  // 2) Previously answered by the live AI: free, no quota.
  if (single) {
    const hit = getCached(question);
    if (hit) {
      countAnswer('cached');
      await pace();
      return lines([meta('cached'), { t: 'text', v: hit }, { t: 'done' }]);
    }
  }
  // 3) No AI provider configured.
  if (!live) return preview('preview');

  // 4) Limits.
  if (quota.state === 'visitor_limit') {
    return preview('preview', `You've used your ${quota.limit} live AI questions for today. Instant answers still work, or email ${personalData.email}.`);
  }
  if (quota.state === 'global_cap') {
    return preview('preview', `The live AI demo has reached its daily limit. Here's an instant answer, or email ${personalData.email}.`);
  }

  // 5) Live AI.
  let upstream = null;
  if (provider() === 'openrouter') {
    const history = messages.slice(-4); // last two exchanges are enough context and keep input tokens low
    try {
      upstream = await openStream([{ role: 'system', content: buildInlinePrompt(messages.filter((m) => m.role === 'user').slice(-2).map((m) => m.content).join(' ')) }, ...history], request.signal);
    } catch {
      return new Response(null, { status: 499 });
    }
    // All free models busy/rate-limited: serve an instant answer and don't charge the visitor.
    if (!upstream) return preview('preview', 'The live AI is busy right now, so here is an instant answer instead.');
  }

  await pace();
  countAnswer('live');
  const setCookie = charge(quota);
  let answer = '';
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event) => {
        if (event.t === 'text') answer += event.v;
        controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'));
      };
      send(meta('live', { remaining: quota.remaining - 1 }));
      try {
        if (upstream) {
          const hooks = {
            onModel: (model) => {
              recordLive({ model });
              send({ t: 'model', v: model });
            },
            onUsage: (u) => recordLive({ promptTokens: u.prompt_tokens, completionTokens: u.completion_tokens }),
          };
          for await (const text of readText(upstream.body, hooks)) send({ t: 'text', v: text });
        }
        else {
          recordLive({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5' });
          await runClaudeAgent(messages, send, request.signal);
        }
        if (!answer.trim()) send({ t: 'error', v: 'The AI returned an empty answer. Please try again.' });
        else if (single) setCached(question, answer);
      } catch (err) {
        if (!request.signal.aborted) {
          console.error('[chat]', err);
          send({ t: 'error', v: 'The assistant is unavailable right now. Please try again in a moment.' });
        }
      } finally {
        send({ t: 'done' });
        controller.close();
      }
    },
  });
  return new Response(stream, { headers: { ...HEADERS, 'Set-Cookie': setCookie } });
}
