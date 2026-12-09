import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Section from '../components/Section'
import usePageTitle from '../components/usePageTitle'
import { formatDate, posts } from '../data/site'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  usePageTitle(post?.title)

  if (!post) return <NotFound />

  return (
    <Section tone="white">
      <article className="mx-auto max-w-3xl">
        <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black">
          <ArrowLeft size={16} aria-hidden="true" /> All posts
        </Link>
        <h1 className="mt-6 text-3xl font-black leading-tight md:text-5xl">{post.title}</h1>
        <time dateTime={post.date} className="mt-4 block text-neutral-500">
          {formatDate(post.date)}
        </time>
        <img src={post.image} alt={post.imageAlt} className="mt-8 w-full rounded-2xl" />
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-800">
          {post.content.map((block, i) =>
            block.type === 'ul' ? (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {block.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{block.text}</p>
            ),
          )}
        </div>
      </article>
    </Section>
  )
}
