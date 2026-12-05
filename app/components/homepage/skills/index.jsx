import { skillsImage } from '@/utils/skill-image';
import { skillGroups } from '@/utils/data/skills';
import Image from 'next/image';
import Reveal from '../../ui/reveal';
import SectionTitle from '../../ui/section-title';

export default function Skills() {
  return (
    <section id="skills" className="my-24 lg:my-32">
      <SectionTitle eyebrow="Toolbox" title="Technologies I" accent="work with" />
      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 2) * 70}>
            <div className="glass h-full p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300/90">{g.title}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {g.skills.map((s) => {
                  const icon = skillsImage(s);
                  return (
                    <li key={s} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-violet-400/40">
                      {icon && <Image src={icon} alt="" width={18} height={18} className="h-[18px] w-[18px]" />}
                      {s}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
