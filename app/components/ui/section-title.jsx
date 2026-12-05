import Reveal from './reveal';

export default function SectionTitle({ eyebrow, title, accent, description, align = 'left' }) {
  return (
    <Reveal className={`mb-10 lg:mb-14 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title} {accent && <span className="gradient-text">{accent}</span>}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>}
    </Reveal>
  );
}
