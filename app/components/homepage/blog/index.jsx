import Link from 'next/link';
import { IoArrowForward } from 'react-icons/io5';
import Reveal from '../../ui/reveal';
import SectionTitle from '../../ui/section-title';
import BlogCard from './blog-card';

export default function Blog({ blogs }) {
  if (!blogs?.length) return null;
  return (
    <section id="blogs" className="my-24 lg:my-32">
      <SectionTitle eyebrow="Writing" title="Latest" accent="articles" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.slice(0, 6).map((blog, i) => (
          <Reveal key={blog.id ?? i} delay={(i % 3) * 70}>
            <BlogCard blog={blog} />
          </Reveal>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Link href="/blog" className="btn-ghost">View all articles <IoArrowForward aria-hidden /></Link>
      </div>
    </section>
  );
}
