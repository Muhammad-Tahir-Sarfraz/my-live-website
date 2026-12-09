import PageHeroBlogs from './_BlogsHero'
import Section from '../components/Section'
import PostCard from '../components/PostCard'
import usePageTitle from '../components/usePageTitle'
import './Blogs.css'
import { posts } from '../data/site'

export default function Blogs() {
  usePageTitle('Blogs')
  return (
    <>
      <PageHeroBlogs />
      <Section tone="black" id="blog">
        <h2 className="text-3xl font-bold md:text-5xl">Posts</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} dark />
          ))}
        </div>
      </Section>
    </>
  )
}
