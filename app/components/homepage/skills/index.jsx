import { aiGroups, engineeringGroups } from '@/utils/data/skills';
import { skillsImage } from '@/utils/skill-image';
import { brandIcons } from '@/utils/skill-icons';
import Image from 'next/image';
import Reveal from '../../ui/reveal';
import SectionTitle from '../../ui/section-title';

function Chip({ name }) {
  const file = skillsImage(name);
  const brand = brandIcons[name];
  const Brand = brand?.[0];
  return (
    <li className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-violet-400/40">
      {file ? (
        <Image src={file} alt="" width={18} height={18} className="h-[18px] w-[18px]" />
      ) : Brand ? (
        <Brand size={16} color={brand[1]} aria-hidden />
      ) : (
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400" />
      )}
      {name}
    </li>
  );
}

function Group({ group, i, accent }) {
  return (
    <Reveal delay={(i % 3) * 70}>
      <div className={`glass h-full p-6 ${accent ? 'border-violet-400/20' : ''}`}>
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300/90">{group.title}</h3>
        <ul className="flex flex-wrap gap-2.5">
          {group.skills.map((s) => <Chip key={s} name={s} />)}
        </ul>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="my-24 lg:my-32">
      <SectionTitle
        eyebrow="Toolbox"
        title="Technologies I"
        accent="work with"
        description="From models and agents to vector search and the infrastructure that runs them, plus the full-stack foundation underneath."
      />

      <Reveal className="mb-4"><p className="eyebrow">AI stack</p></Reveal>
      <div className="grid gap-4 lg:grid-cols-3">
        {aiGroups.map((g, i) => <Group key={g.title} group={g} i={i} accent />)}
      </div>

      <Reveal className="mb-4 mt-12"><p className="eyebrow">Engineering</p></Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        {engineeringGroups.map((g, i) => <Group key={g.title} group={g} i={i} />)}
      </div>
    </section>
  );
}
