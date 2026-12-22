'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LIVE_PROMPT, SUGGESTIONS } from '@/lib/suggestions';
import { IoClose, IoSend } from 'react-icons/io5';
import { LuMessageCircle } from 'react-icons/lu';


const SOURCE_BADGES = {
  instant: ['Instant answer', 'border-cyan-400/25 bg-cyan-400/5 text-cyan-200'],
  cached: ['Cached AI answer', 'border-sky-400/25 bg-sky-400/5 text-sky-200'],
  live: ['Live AI', 'border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-200'],
  preview: ['Preview answer', 'border-white/15 bg-white/5 text-slate-300'],
};

const TOOL_LABELS = {
  get_profile: 'Read profile',
  list_projects: 'Looked up projects',
  get_experience: 'Checked experience',
  get_education: 'Checked education',
  get_skills: 'Checked skills',
  get_ai_services: 'Checked AI services',
  get_contact: 'Found contact details',
};

// Tiny, safe inline formatter: **bold**, `code`, [text](url), bare URLs. No innerHTML.
function Inline({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\)|https?:\/\/[^\s)]+)/g);
  return parts.map((p, i) => {
    if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={i} className="font-semibold text-white">{p.slice(2, -2)}</strong>;
    if (/^`[^`]+`$/.test(p)) return <code key={i} className="rounded bg-white/10 px-1 font-mono text-[0.85em]">{p.slice(1, -1)}</code>;
    const md = p.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (md) return <a key={i} href={md[2]} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline underline-offset-2">{md[1]}</a>;
    if (/^https?:\/\//.test(p)) return <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="break-all text-cyan-300 underline underline-offset-2">{p}</a>;
    return p;
  });
}

function Message({ m, showModel }) {
  if (m.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2.5 text-sm text-white">
          {m.content}
        </p>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-start gap-2">
      {m.source && SOURCE_BADGES[m.source] && (
        <span className={`max-w-full truncate rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${SOURCE_BADGES[m.source][1]}`}>
          {SOURCE_BADGES[m.source][0]}
          {showModel && m.model && <span className="normal-case tracking-normal"> · {m.model}</span>}
        </span>
      )}
      {m.tools?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {m.tools.map((t, i) => (
            <span key={i} className="chip !border-cyan-400/20 !bg-cyan-400/5 font-mono !text-[11px] !text-cyan-200">
              ⚙ {TOOL_LABELS[t] || t}
            </span>
          ))}
        </div>
      )}
      {m.content ? (
        <div className="max-w-[92%] space-y-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-4 py-2.5 text-sm leading-relaxed text-slate-200">
          {m.content.split('\n').map((line, i) =>
            /^\s*[-•]\s+/.test(line) ? (
              <p key={i} className="flex gap-2"><span className="text-violet-300">•</span><span><Inline text={line.replace(/^\s*[-•]\s+/, '')} /></span></p>
            ) : line.trim() ? (
              <p key={i}><Inline text={line} /></p>
            ) : null,
          )}
        </div>
      ) : (
        !m.error && (
          <div className="flex gap-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3" aria-label="Thinking">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d * 120}ms` }} />
            ))}
          </div>
        )
      )}
      {m.notice && <p className="max-w-[92%] text-xs leading-relaxed text-amber-200/90">{m.notice}</p>}
      {m.error && <p className="text-sm text-rose-300">{m.error}</p>}
    </div>
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [quota, setQuota] = useState(null); // { live, limit, remaining }
  const scroller = useRef(null);
  const inputRef = useRef(null);
  const messagesRef = useRef(messages);
  const busyRef = useRef(false);
  messagesRef.current = messages;

  const send = useCallback(async (text, { forceLive = false } = {}) => {
    const content = text.trim();
    if (!content || busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    setInput('');

    const history = [...messagesRef.current, { role: 'user', content }];
    setMessages([...history, { role: 'assistant', content: '', tools: [] }]);
    const patch = (fn) =>
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = fn(next[next.length - 1]);
        return next;
      });

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ forceLive, messages: history.map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Something went wrong.');
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line);
          if (ev.t === 'text') patch((m) => ({ ...m, content: m.content + ev.v }));
          else if (ev.t === 'model') patch((m) => ({ ...m, model: ev.v }));
          else if (ev.t === 'tool') patch((m) => ({ ...m, tools: [...m.tools, ev.name] }));
          else if (ev.t === 'meta') {
            patch((m) => ({ ...m, source: ev.source, notice: ev.notice }));
            setQuota((prev) => ({ ...prev, live: ev.live, limit: ev.limit, remaining: ev.remaining }));
          }
          else if (ev.t === 'error') patch((m) => ({ ...m, error: ev.v }));
        }
      }
    } catch (err) {
      patch((m) => ({ ...m, error: err.message || 'Something went wrong.' }));
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, []);

  // Open from anywhere (nav button, hero, contact) and via Ctrl/Cmd+K. Esc closes.
  useEffect(() => {
    const onOpen = (e) => {
      setOpen(true);
      if (e.detail?.prompt) send(e.detail.prompt);
    };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('open-assistant', onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('open-assistant', onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, [send]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 50);
    fetch('/api/chat').then((r) => r.json()).then(setQuota).catch(() => {});
  }, [open]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AI assistant"
          className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-xl shadow-violet-500/40 transition hover:scale-105"
        >
          <LuMessageCircle aria-hidden size={24} />
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="AI assistant"
          className="fixed inset-x-3 bottom-3 z-50 flex h-[min(34rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/90 shadow-2xl shadow-black/60 backdrop-blur-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[24rem]"
        >
          <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"><LuMessageCircle aria-hidden size={16} /></span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Ask Ayas&apos; AI</p>
                <p className="flex items-center gap-1.5 text-[11px] text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{quota?.live ? `${quota.remaining} of ${quota.limit} live AI questions left today` : 'Answers from his real portfolio'}</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10"><IoClose size={18} /></button>
          </header>

          <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.length === 0 && (
              <div className="space-y-3">
                <p className="text-sm text-slate-300">Hi! I can tell you about Ayas&apos; projects, skills and experience, or how to work with him. Try one:</p>
                {quota?.live && quota.remaining > 0 && (
                  <button type="button" onClick={() => send(LIVE_PROMPT, { forceLive: true })} className="w-full rounded-2xl border border-fuchsia-400/40 bg-fuchsia-400/10 px-4 py-3 text-left transition hover:bg-fuchsia-400/20">
                    <span className="block text-sm font-medium text-white">{LIVE_PROMPT}</span>
                    <span className="mt-1 block text-[11px] text-fuchsia-200">Written live by an AI model. Uses 1 of your {quota.limit} daily questions.</span>
                  </button>
                )}
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => send(s)} className="chip transition hover:border-violet-400/50 hover:bg-white/10">{s}</button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => <Message key={i} m={m} showModel={quota?.showModel} />)}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="border-t border-white/10 p-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-4 pr-1.5 focus-within:border-violet-400/60">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                placeholder="Ask anything…"
                aria-label="Your question"
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 disabled:opacity-40">
                <IoSend size={15} />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-slate-500">AI can make mistakes. Agents can connect via MCP at <span className="font-mono">/api/mcp</span></p>
          </form>
        </section>
      )}
    </>
  );
}
