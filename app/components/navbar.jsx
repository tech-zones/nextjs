'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { IoClose, IoMenu } from 'react-icons/io5';
import { LuMessageCircle } from 'react-icons/lu';
import { openAssistant } from './assistant/open';

const links = [
  { href: '#ai', label: 'AI & Agents' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#publications', label: 'Research' },
  { href: '#blogs', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const id = `#${e.target.id}`;
          setActive((cur) => (e.isIntersecting ? id : cur === id ? '' : cur));
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled || open
            ? 'border-white/10 bg-ink-900/70 shadow-lg shadow-black/30 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight" aria-label="Home">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm">A</span>
          <span className="hidden sm:inline">Ayas</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={`/${l.href}`}
                className={`rounded-full px-2.5 py-1.5 text-sm transition-colors ${
                  active === l.href ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => openAssistant()} className="btn-primary !px-4 !py-2">
            <LuMessageCircle aria-hidden size={14} />
            <span>Ask AI</span>
            <kbd className="ml-1 hidden rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] sm:inline">Ctrl K</kbd>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IoClose size={20} /> : <IoMenu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl p-2 lg:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={`/${l.href}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-white/10"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
