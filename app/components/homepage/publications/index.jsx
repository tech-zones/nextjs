import { publications } from '@/utils/data/publications';
import { LuArrowUpRight, LuFileText } from 'react-icons/lu';
import Reveal from '../../ui/reveal';
import SectionTitle from '../../ui/section-title';

export default function Publications() {
  return (
    <section id="publications" className="my-24 lg:my-32">
      <SectionTitle eyebrow="Research" title="Selected" accent="publications" />
      <div className="grid gap-4">
        {publications.map((p, i) => (
          <Reveal key={p.id} delay={i * 70}>
            <a href={p.url} target="_blank" rel="noreferrer" className="glass glass-hover flex items-start gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><LuFileText aria-hidden size={22} /></span>
              <div>
                {(p.venue || p.year) && <p className="font-mono text-xs text-fuchsia-300">{[p.venue, p.year].filter(Boolean).join(', ')}</p>}
                <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{p.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-violet-300">Read on ResearchGate <LuArrowUpRight aria-hidden /></span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
