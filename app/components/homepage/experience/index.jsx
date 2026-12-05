import { experiences } from '@/utils/data/experience';
import Reveal from '../../ui/reveal';
import SectionTitle from '../../ui/section-title';

export default function Experience() {
  return (
    <section id="experience" className="my-24 lg:my-32">
      <SectionTitle eyebrow="Career" title="Where I've" accent="worked" />
      <ol className="relative ml-3 border-l border-white/10">
        {experiences.map((e, i) => (
          <Reveal as="li" key={e.id} delay={Math.min(i, 4) * 60} className="relative pb-8 pl-8 last:pb-0">
            <span className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-[#070914] ${i === 0 ? 'bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.2)]' : 'bg-violet-400'}`} />
            <div className="glass glass-hover p-5">
              <p className="font-mono text-xs text-fuchsia-300">{e.duration.replace(/[()]/g, '')}</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">{e.title}</h3>
              <p className="text-sm text-slate-400">{e.company}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
