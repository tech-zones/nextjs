import Link from 'next/link';
import { FaGithub } from 'react-icons/fa';
import { BiLogoLinkedin } from 'react-icons/bi';
import { personalData } from '@/utils/data/personal-data';

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {personalData.name}. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link href="/llms.txt" className="hover:text-white">llms.txt</Link>
          <Link href="/#ai" className="font-mono text-xs hover:text-white">MCP</Link>
          <Link href={personalData.github} target="_blank" aria-label="GitHub" className="hover:text-white"><FaGithub size={18} /></Link>
          <Link href={personalData.linkedIn} target="_blank" aria-label="LinkedIn" className="hover:text-white"><BiLogoLinkedin size={20} /></Link>
        </div>
      </div>
    </footer>
  );
}
