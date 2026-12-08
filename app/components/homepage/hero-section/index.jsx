import { projects } from '@/lib/portfolio';
import { personalData } from '@/utils/data/personal-data';
import Image from 'next/image';
import Link from 'next/link';
import { BiLogoLinkedin } from 'react-icons/bi';
import { FaGithub } from 'react-icons/fa';
import { FaDev } from 'react-icons/fa6';
import { IoArrowForward } from 'react-icons/io5';
import AskButton from '../../assistant/ask-button';
import Reveal from '../../ui/reveal';

const aiProjects = projects.filter((p) => p.category === 'ai');

const socials = [
  { href: personalData.github, label: 'GitHub', Icon: FaGithub },
  { href: personalData.linkedIn, label: 'LinkedIn', Icon: BiLogoLinkedin },
  { href: personalData.devio, label: 'DEV Community', Icon: FaDev },
];

export default function HeroSection() {
  const stats = [
    { value: '10+', label: 'Years experience' },
    { value: String(projects.length), label: 'Projects delivered' },
    { value: String(aiProjects.length), label: 'AI-powered products' },
  ];

  return (
    <section className="relative grid items-center gap-12 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-20">
      <div>
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to AI agent &amp; MCP projects
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mb-6 flex items-center gap-4">
            <Image src="/k.png" alt={personalData.name} width={72} height={72} priority className="rounded-full ring-2 ring-violet-400/50 ring-offset-4 ring-offset-[#070914]" />
            <div>
              <p className="font-display text-xl font-semibold text-white">{personalData.name}</p>
              <p className="text-sm text-slate-400">{personalData.designation}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Building <span className="gradient-text">intelligent agents</span> and products that scale.
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">{personalData.summary}</p>
        </Reveal>

        <Reveal delay={260} className="mt-8 flex flex-wrap items-center gap-3">
          <AskButton prompt="What AI agents has Ayas built?">Ask my AI</AskButton>
          <Link href="#projects" className="btn-ghost">
            View projects <IoArrowForward aria-hidden />
          </Link>
          <div className="ml-1 flex items-center gap-2">
            {socials.map(({ href, label, Icon }) => (
              <Link key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/30 hover:text-white">
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal delay={320}>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-white">{s.value}</dd>
                <p className="mt-1 text-xs text-slate-400">{s.label}</p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Agent trace preview (real tool names and data from the site) */}
      <Reveal delay={200} className="relative">
        <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-400/20 blur-2xl" />
        <div className="glass overflow-hidden font-mono text-[13px] leading-relaxed">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-rose-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-300/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs text-slate-400">agent-trace</span>
          </div>
          <div className="space-y-3 p-5">
            <p className="text-slate-300"><span className="text-fuchsia-400">visitor</span> › What AI products has Ayas built?</p>
            <p className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-cyan-200">
              ⚙ list_projects<span className="text-slate-400">{'({ category: "ai" })'}</span>
            </p>
            <p className="text-slate-300"><span className="text-emerald-400">agent</span> › Found {aiProjects.length} projects:</p>
            <ul className="space-y-1.5 pl-4 text-slate-400">
              {aiProjects.slice(0, 4).map((p) => (
                <li key={p.id} className="flex gap-2"><span className="text-violet-400">▸</span>{p.name}</li>
              ))}
              {aiProjects.length > 4 && <li className="pl-5 text-slate-500">+ {aiProjects.length - 4} more</li>}
            </ul>
            <p className="flex items-center text-slate-500">
              <span className="mr-2 text-fuchsia-400">visitor</span>›<span className="ml-2 inline-block h-4 w-2 animate-caret bg-slate-300" />
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
