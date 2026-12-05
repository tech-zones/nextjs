import { tools } from '@/lib/portfolio';
import { aiServices } from '@/utils/data/ai-services';
import { IoChatbubblesOutline, IoExtensionPuzzleOutline, IoHardwareChipOutline, IoLibraryOutline } from 'react-icons/io5';
import Reveal from '../../ui/reveal';
import SectionTitle from '../../ui/section-title';
import McpCard from './mcp-card';

const icons = {
  agents: IoHardwareChipOutline,
  rag: IoLibraryOutline,
  mcp: IoExtensionPuzzleOutline,
  apps: IoChatbubblesOutline,
};

export default function AiSection() {
  return (
    <section id="ai" className="my-24 lg:my-32">
      <SectionTitle
        eyebrow="What I build"
        title="AI agents,"
        accent="done properly"
        description="From a single chatbot to multi-tool agents wired into your real systems, built to be reliable, observable and useful on day one."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {aiServices.map((s, i) => {
          const Icon = icons[s.id] || IoHardwareChipOutline;
          return (
            <Reveal key={s.id} delay={i * 70}>
              <article className="glass glass-hover h-full p-6">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500/30 to-cyan-400/20 text-violet-200">
                  <Icon size={22} />
                </span>
                <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-4">
        <McpCard toolNames={tools.map((t) => t.name)} />
      </Reveal>
    </section>
  );
}
