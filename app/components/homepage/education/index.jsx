import { educations } from '@/utils/data/educations';
import { IoSchoolOutline } from 'react-icons/io5';
import Reveal from '../../ui/reveal';
import SectionTitle from '../../ui/section-title';

export default function Education() {
  return (
    <section id="education" className="my-24 lg:my-32">
      <SectionTitle eyebrow="Background" title="Education &" accent="learning" />
      <div className="grid gap-4 md:grid-cols-2">
        {educations.map((e, i) => (
          <Reveal key={e.id} delay={i * 70}>
            <div className="glass glass-hover flex h-full items-start gap-4 p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><IoSchoolOutline size={22} /></span>
              <div>
                <p className="font-mono text-xs text-fuchsia-300">{e.duration}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">{e.title}</h3>
                <p className="text-sm text-slate-400">{e.institution}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
