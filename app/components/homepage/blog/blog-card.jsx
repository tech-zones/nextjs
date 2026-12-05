import { timeConverter } from '@/utils/time-converter';
import Image from 'next/image';
import Link from 'next/link';
import { BsHeartFill } from 'react-icons/bs';

export default function BlogCard({ blog }) {
  return (
    <Link href={blog.url} target="_blank" rel="noopener noreferrer" className="glass glass-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image src={blog.cover_image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span>{timeConverter(blog.published_at)}</span>
          <span className="flex items-center gap-1.5 text-fuchsia-300"><BsHeartFill size={11} />{blog.public_reactions_count}</span>
        </div>
        <h3 className="font-display text-lg font-semibold leading-snug text-white transition group-hover:text-violet-300">{blog.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-400">{blog.description}</p>
        <p className="mt-4 font-mono text-xs text-cyan-300/90">{blog.reading_time_minutes} min read</p>
      </div>
    </Link>
  );
}
