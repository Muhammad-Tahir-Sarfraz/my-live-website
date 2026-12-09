import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { formatDate } from '../data/site'

export default function PostCard({ post, dark = false }) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border ${dark ? 'border-white/15 bg-neutral-900 text-white' : 'border-black/10 bg-white text-black'}`}
    >
      <Link to={`/blogs/${post.slug}`} tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <time dateTime={post.date} className={`text-sm ${dark ? 'text-white/60' : 'text-neutral-500'}`}>
          {formatDate(post.date)}
        </time>
        <h3 className="text-xl font-bold leading-snug">
          <Link to={`/blogs/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        <p className={dark ? 'text-white/70' : 'text-neutral-600'}>{post.excerpt}</p>
        <Link
          to={`/blogs/${post.slug}`}
          className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold hover:gap-3"
        >
          Read more <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
