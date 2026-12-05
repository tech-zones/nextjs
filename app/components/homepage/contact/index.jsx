import { personalData } from '@/utils/data/personal-data';
import Link from 'next/link';
import { BiLogoLinkedin } from 'react-icons/bi';
import { FaGithub } from 'react-icons/fa';
import { IoCallOutline, IoLocationOutline, IoMailOutline } from 'react-icons/io5';
import AskButton from '../../assistant/ask-button';
import Reveal from '../../ui/reveal';

const phones = [personalData.phone, personalData.phone2].filter(Boolean);

export default function ContactSection() {
  return (
    <section id="contact" className="my-24 lg:my-32">
      <Reveal className="glass relative overflow-hidden p-8 text-center sm:p-14">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-400/15" />
        <p className="eyebrow mb-3">Let&apos;s talk</p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Have an <span className="gradient-text">AI project</span> in mind?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-400">Agents, RAG, MCP integrations or a full platform. Tell me what you&apos;re building and I&apos;ll get back to you.</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${personalData.email}`} className="btn-primary"><IoMailOutline aria-hidden size={18} />{personalData.email}</a>
          <AskButton prompt="How can I work with Ayas?" className="btn-ghost">Ask the AI first</AskButton>
        </div>

        <ul className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-slate-300 sm:flex-row sm:gap-8">
          {phones.map((p) => (
            <li key={p}><a href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-white"><IoCallOutline aria-hidden />{p}</a></li>
          ))}
          <li className="flex items-center gap-2"><IoLocationOutline aria-hidden />{personalData.address.trim()}</li>
        </ul>

        <div className="mt-6 flex justify-center gap-3">
          <Link href={personalData.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 hover:border-white/30"><BiLogoLinkedin size={20} /></Link>
          <Link href={personalData.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 hover:border-white/30"><FaGithub size={18} /></Link>
        </div>
      </Reveal>
    </section>
  );
}
