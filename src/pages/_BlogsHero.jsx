import { PageHero, Badge } from '../components/Section'

export default function BlogsHero() {
  return (
    <PageHero
      name="blogs"
      image="/images/dark-texture.webp"
      aside={<img src="/images/blogs-hero.webp" alt="A laptop with a code icon next to a mug" className="w-full rounded-2xl" fetchpriority="high" />}
    >
      <Badge tone="glass">Blogs</Badge>
      <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">Latest Blog &amp; Tips</h1>
      <p className="mt-6 max-w-xl text-white/80">
        Learn, explore and stay updated with web development tips, tricks and insights.
      </p>
    </PageHero>
  )
}
