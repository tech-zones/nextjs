'use client';
import { useState } from 'react';
import { IoHardwareChipOutline, IoLayersOutline } from 'react-icons/io5';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'platform', label: 'Platforms' },
];
const MAX_TAGS = 6;

export default function ProjectGrid({ projects }) {
  const [filter, setFilter] = useState('all');
  const visible = projects.filter((p) => filter === 'all' || p.category === filter);

  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="mb-8 inline-flex rounded-full border border-white/10 bg-white/5 p-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-4 py-1.5 text-sm transition ${filter === f.id ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => {
          const Icon = p.category === 'ai' ? IoHardwareChipOutline : IoLayersOutline;
          return (
            <article key={p.id} className="glass glass-hover group flex flex-col p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${p.category === 'ai' ? 'bg-fuchsia-500/15 text-fuchsia-300' : 'bg-cyan-400/10 text-cyan-300'}`}>
                  <Icon size={20} />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">{p.category === 'ai' ? 'AI' : 'Platform'}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tools.slice(0, MAX_TAGS).map((t) => <span key={t} className="chip">{t}</span>)}
                {p.tools.length > MAX_TAGS && <span className="chip">+{p.tools.length - MAX_TAGS}</span>}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
