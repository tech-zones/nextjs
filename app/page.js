import { personalData } from '@/utils/data/personal-data';
import AiSection from './components/homepage/ai';
import Blog from './components/homepage/blog';
import ContactSection from './components/homepage/contact';
import Education from './components/homepage/education';
import Experience from './components/homepage/experience';
import HeroSection from './components/homepage/hero-section';
import Projects from './components/homepage/projects';
import Publications from './components/homepage/publications';
import Skills from './components/homepage/skills';

// A failing dev.to request must never take the whole homepage down.
async function getBlogs() {
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${personalData.devUsername}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.filter((item) => item?.cover_image);
  } catch {
    return [];
  }
}

export default async function Home() {
  const blogs = await getBlogs();
  return (
    <>
      <HeroSection />
      <AiSection />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <Publications />
      <Blog blogs={blogs} />
      <ContactSection />
    </>
  );
}
