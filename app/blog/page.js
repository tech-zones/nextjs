import { personalData } from '@/utils/data/personal-data';
import BlogCard from '../components/homepage/blog/blog-card';
import SectionTitle from '../components/ui/section-title';

export const metadata = { title: 'Articles' };

async function getBlogs() {
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${personalData.devUsername}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    return (await res.json()).filter((b) => b?.cover_image);
  } catch {
    return [];
  }
}

export default async function Page() {
  const blogs = await getBlogs();
  return (
    <section className="py-10">
      <SectionTitle eyebrow="Writing" title="All" accent="articles" />
      {blogs.length === 0 ? (
        <p className="text-slate-400">Articles are unavailable right now. Please check back soon.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => <BlogCard blog={blog} key={blog.id} />)}
        </div>
      )}
    </section>
  );
}
