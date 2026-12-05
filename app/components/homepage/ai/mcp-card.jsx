'use client';
import { useEffect, useState } from 'react';
import CopyButton from '../../ui/copy-button';

export default function McpCard({ toolNames }) {
  const [url, setUrl] = useState('/api/mcp');
  useEffect(() => setUrl(`${window.location.origin}/api/mcp`), []);

  return (
    <div className="glass relative overflow-hidden p-6 sm:p-8">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
      <p className="eyebrow mb-2">Live demo</p>
      <h3 className="font-display text-2xl font-semibold text-white">This site is an MCP server</h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
        Add the endpoint below as a remote MCP server in your AI assistant and ask it about my work directly. It&apos;s read-only and uses the same tools as the chat assistant on this page.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <code className="min-w-0 flex-1 truncate rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 font-mono text-sm text-cyan-200">{url}</code>
        <CopyButton text={url} label="Copy URL" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {toolNames.map((n) => <span key={n} className="chip font-mono">{n}</span>)}
      </div>
    </div>
  );
}
