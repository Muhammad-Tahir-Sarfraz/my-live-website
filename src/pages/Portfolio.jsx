import { ArrowRight, ArrowDown, Code2, MessageCircle, Palette, Rocket, Search } from 'lucide-react'
import Button from '../components/Button'
import Section, { Badge, PageHero } from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import usePageTitle from '../components/usePageTitle'
import './Portfolio.css'
import { projects, site } from '../data/site'

const process = [
  { icon: Search, title: 'Discovery', text: 'Goals, audience, content, and what success looks like — defined before design begins.' },
  { icon: Palette, title: 'Design', text: 'A clean layout, clear hierarchy, and a look that feels premium on every screen.' },
  { icon: Code2, title: 'Development', text: 'Fast, responsive build with careful spacing, testing, and polished details.' },
  { icon: Rocket, title: 'Launch & Support', text: 'Launch, checks, and practical support so the site stays sharp after go-live.' },
]

export default function Portfolio() {
  usePageTitle('Portfolio')
  const count = projects.length
  const types = new Set(projects.map((p) => p.type)).size

  return (
    <>
      <PageHero
        name="portfolio"
        image="/images/dark-texture.webp"
        aside={<img src="/images/portfolio-hero.webp" alt="Dual monitors showing an online store and an analytics dashboard" className="w-full rounded-2xl" fetchpriority="high" />}
      >
        <Badge tone="glass">MY PROJECTS</Badge>
        <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">Projects I Built While Learning</h1>
        <p className="mt-6 max-w-xl text-white/80">
          These are practice projects I built to learn WordPress, HTML, CSS &amp; JavaScript. I am now looking for my
          first freelance project.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/portfolio#work" icon={ArrowDown}>View Projects</Button>
          <Button to="/contact" icon={ArrowRight}>Contact Me</Button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
          <li>{count} practice {count === 1 ? 'project' : 'projects'}</li>
          <li>{types} project {types === 1 ? 'type' : 'types'}</li>
          <li>Built step by step</li>
        </ul>
      </PageHero>

      <Section tone="white" id="work">
        <Badge>BROWSE THE WORK</Badge>
        <h2 className="mt-5 text-3xl font-bold md:text-5xl">Projects</h2>
        <p className="mt-4 text-neutral-600">
          Showing {count} {count === 1 ? 'project' : 'projects'}. Every project is labelled honestly as practice work.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>

      <Section tone="black">
        <Badge tone="glass">HOW WE WORK</Badge>
        <h2 className="mt-5 text-3xl font-bold md:text-5xl">A simple process, no surprises</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-2xl border border-white/15 p-6">
              <Icon size={32} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">
                <span className="text-white/50">{String(i + 1).padStart(2, '0')} — </span>
                {title}
              </h3>
              <p className="mt-2 text-white/70">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-3xl rounded-3xl border border-black/10 p-8 text-center md:p-14">
          <Badge>Available for new projects</Badge>
          <h2 className="mt-5 text-3xl font-bold md:text-4xl">Have a project in mind? Let&rsquo;s build it together</h2>
          <p className="mt-5 text-neutral-600">
            Tell me about your business, your goals, and your timeline. You&rsquo;ll get a clear plan, honest timeline,
            and a website built to perform.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="dark" icon={ArrowRight}>Get a Quote</Button>
            <Button href={site.whatsapp} variant="dark" icon={MessageCircle}>WhatsApp</Button>
          </div>
        </div>
      </Section>
    </>
  )
}
