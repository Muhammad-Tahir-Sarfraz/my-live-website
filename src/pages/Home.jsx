import { ArrowRight, Clock, Mail, MapPin, Phone, CheckCircle2, BadgeCheck } from 'lucide-react'
import Button from '../components/Button'
import Section, { Badge } from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import PostCard from '../components/PostCard'
import ContactForm from '../components/ContactForm'
import usePageTitle from '../components/usePageTitle'
import './Home.css'
import { posts, projects, site, skills } from '../data/site'

const stats = [
  { value: '5+', label: 'Practice Projects' },
  { value: '100%', label: 'Commitment' },
  { value: '24 Hours', label: 'Reply Within' },
]

export default function Home() {
  usePageTitle('')

  return (
    <>
      {/* Hero */}
      <section className="home-hero bg-black text-white">
        <div className="mx-auto grid max-w-site items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
          <div className="home-hero__text">
            <Badge tone="glass">WEB DEVELOPER</Badge>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              Your Business Deserves A Website That Works
            </h1>
            <p className="mt-6 max-w-xl text-white/80">
              I&rsquo;m {site.name} — Web Developer from Lahore. I build clean, fast, and professional websites for
              businesses, portfolios, and online stores. Using WordPress, Elementor, HTML, CSS, and JavaScript, I
              create modern, mobile-friendly, and SEO-ready websites that not only look premium but also help your
              business grow, build trust, and convert visitors into customers. From business websites to portfolios
              and complete e-commerce stores, my focus is simple — beautiful design, smooth performance, and a website
              that truly works for you.
            </p>
            <div className="mt-8">
              <Button to="/portfolio">PROJECTS</Button>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-bold md:text-3xl">{s.value}</dd>
                  <p className="mt-1 text-sm text-white/60" aria-hidden="true">
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>
          </div>
          <figure className="home-hero__media relative">
            <img
              src="/images/home-hero.webp"
              alt={`${site.name} presenting a website on a laptop`}
              className="w-full rounded-2xl object-cover"
              fetchpriority="high"
            />
            <figcaption className="mt-3 text-center text-sm tracking-widest text-white/70">
              {site.name.toUpperCase()}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Projects */}
      <Section tone="white" id="projects">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold md:text-5xl">My Projects</h2>
            <p className="mt-4 text-neutral-600">
              Real work. Real results. Every website below is built to look beautiful and work perfectly for your
              business. These are not just designs — they are fast, responsive websites built to help real businesses
              grow online.
            </p>
          </div>
          <Button to="/portfolio" variant="dark" icon={ArrowRight} className="self-start">
            View All projects
          </Button>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>

      {/* About + skills */}
      <Section tone="black" id="about">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Badge tone="glass">ABOUT ME</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">A Little About Me</h2>
            <p className="mt-5 max-w-xl text-white/80">
              I&rsquo;m {site.shortName} — a WordPress developer who helps small businesses look credible online. I
              focus on clean layouts, fast loading and pages that are easy for clients to update.
            </p>
            <ul className="mt-6 grid gap-3 text-white/90">
              {[
                [MapPin, 'Based in Lahore'],
                [BadgeCheck, 'Available for Freelance'],
                [Clock, 'Reply in 24h'],
              ].map(([Icon, text]) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon size={18} aria-hidden="true" /> {text}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/about" icon={ArrowRight}>
                More About Me
              </Button>
            </div>
          </div>

          <div id="skills" className="rounded-2xl bg-white p-6 text-black md:p-8">
            <h3 className="text-lg font-bold">My Skills</h3>
            <ul className="mt-6 grid gap-5">
              {skills.map((s) => (
                <li key={s.name}>
                  <div className="mb-1.5 flex justify-between text-sm font-medium">
                    <span>{s.name}</span>
                    <span>{s.level}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={s.name}
                    aria-valuenow={s.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 overflow-hidden rounded-full bg-neutral-200"
                  >
                    <div className="h-full rounded-full bg-black" style={{ width: `${s.level}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm tracking-widest text-neutral-500">TAHIR SARFRAZ LAHORE.PK</p>
          </div>
        </div>
      </Section>

      {/* Latest posts */}
      <Section tone="white">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl font-bold md:text-5xl">Latest Posts</h2>
          <Button to="/blogs" variant="dark" icon={ArrowRight} className="self-start">
            Get Blog page
          </Button>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      {/* Commitment */}
      <Section tone="black">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold md:text-5xl">100% Committed</h2>
          <p className="mt-6 text-white/80">
            When you work with me, you get more than just a service. You get a partner who cares about your success. I
            will handle your project with honesty, creativity, and care. I will respect your deadlines and do my best to
            help your business grow. Let&rsquo;s work together and build something great!
          </p>
        </div>
      </Section>

      {/* Contact */}
      <Section tone="mist" id="contact">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Badge>CONTACT</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">Let&rsquo;s Work Together</h2>
            <p className="mt-5 max-w-xl text-neutral-700">
              Have a project idea, need a website, or just want to discuss? I&rsquo;m available for freelance work and
              collaborations. Feel free to reach out and I&rsquo;ll get back to you within 24 hours.
            </p>
            <ul className="mt-8 grid gap-4">
              {[
                [Phone, 'Phone', site.phoneDisplay, `tel:${site.phoneHref}`],
                [Mail, 'Email', site.email, `mailto:${site.email}`],
                [MapPin, 'Location', site.city, 'https://maps.app.goo.gl/q6zqNfbSYSKuiA4J7'],
              ].map(([Icon, label, value, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex items-center gap-4 rounded-xl bg-white p-4 transition-shadow hover:shadow-md"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black text-white">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-neutral-500">{label}</span>
                      <span className="block font-medium">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  )
}
