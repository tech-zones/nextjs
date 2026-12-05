import { projects } from '@/lib/portfolio';
import SectionTitle from '../../ui/section-title';
import ProjectGrid from './project-grid';

export default function Projects() {
  return (
    <section id="projects" className="my-24 lg:my-32">
      <SectionTitle eyebrow="Selected work" title="Projects that" accent="shipped" description="AI products and full-stack platforms, from first prototype to production." />
      <ProjectGrid projects={projects} />
    </section>
  );
}
