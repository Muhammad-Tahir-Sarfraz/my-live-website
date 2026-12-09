import { ArrowRight, BookOpen, Briefcase, Building2, Clock, Code2, GraduationCap, MapPin, ShoppingCart, Target } from 'lucide-react'
import Button from '../components/Button'
import Section, { Badge, PageHero } from '../components/Section'
import usePageTitle from '../components/usePageTitle'
import './About.css'
import { site } from '../data/site'

const education = [
  { icon: GraduationCap, title: 'Associate Degree', text: 'Formal Education — a strong foundation and the discipline to finish what I start.' },
  { icon: BookOpen, title: 'Self-Learning', text: 'Online learning + daily practice — learning by doing, not just by watching.' },
  { icon: Code2, title: 'Continuous Learning', text: 'Always learning new tools — because the web keeps moving, and I want to keep moving with it.' },
]

const journey = [
  { n: '01', title: 'Started With Basics', text: 'HTML & CSS. I learned how real pages are structured, styled, and made easy to read on every screen.' },
  { n: '02', title: 'Moved To WordPress', text: 'Elementor + custom layouts. I learned how to turn a design idea into a working, editable website.' },
  { n: '03', title: 'Building Practice Websites', text: 'Turning learning into real websites. Every practice project teaches me something I can use for a client.' },
]

const builds = [
  { icon: Building2, title: 'Business Websites', text: 'Clean, fast websites for shops & small businesses.' },
  { icon: Briefcase, title: 'Portfolio Websites', text: 'Professional portfolios to showcase work.' },
  { icon: ShoppingCart, title: 'E-commerce Stores', text: 'Simple online stores to sell products.' },
  { icon: Target, title: 'Landing Pages', text: 'Focused pages for offers & leads.' },
]

export default function About() {
  usePageTitle('About')

  return (
    <>
      <PageHero
        name="about"
        image="/images/dark-texture.webp"
        aside={
          <div className="relative">
            <img src="/images/about-hero.webp" alt="A developer's desk with a WordPress dashboard and code on screen" className="w-full rounded-2xl" fetchpriority="high" />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-black shadow-lg">
              <GraduationCap size={28} aria-hidden="true" />
              <span className="font-bold">Associate Degree Web Developer</span>
            </div>
          </div>
        }
      >
        <Badge tone="glass">About me</Badge>
        <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
          I&rsquo;m {site.name} — Web Developer From Lahore
        </h1>
        <p className="mt-6 max-w-xl text-white/80">
          I am a web developer with an Associate Degree, learning by building and growing one honest project at a time.
          I enjoy turning clear ideas into clean, fast, and easy-to-use websites — and I am ready for my first
          freelance project.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/#skills" icon={ArrowRight}>My Skills</Button>
          <Button to="/about#build" variant="outline">What I Build</Button>
        </div>
        <ul className="mt-8 grid gap-2 text-white/90">
          <li className="flex items-center gap-3"><MapPin size={18} aria-hidden="true" /> Lahore, Pakistan</li>
          <li className="flex items-center gap-3"><Briefcase size={18} aria-hidden="true" /> Available for freelance work</li>
        </ul>
      </PageHero>

      {/* Who I am */}
      <Section tone="white" id="my-about">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <img src="/images/about-me.webp" alt={`Portrait of ${site.name}`} loading="lazy" className="w-full rounded-2xl" />
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                [MapPin, 'Based in Lahore, Pakistan'],
                [Briefcase, 'Available For Freelance Work'],
                [Clock, 'Reply Within 24 Hours'],
              ].map(([Icon, text]) => (
                <li key={text} className="flex items-center gap-3 rounded-xl border border-black/10 p-4 text-sm font-medium">
                  <Icon size={20} className="shrink-0" aria-hidden="true" /> {text}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Badge>WHO I AM</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">A Little About Me</h2>
            <p className="mt-5 text-neutral-700">
              I started with a simple curiosity: how does a website actually work? That question turned into daily
              learning — reading, watching, practising, and rebuilding things until they made sense. I do not try to
              sound like an expert. I try to be clear, careful, and consistent.
            </p>
            <p className="mt-4 text-neutral-700">
              Today, I focus on websites that are clean on the outside and simple on the inside. A good website should
              load fast, look professional, and help a visitor understand what a business offers — without confusion.
            </p>
          </div>
        </div>
      </Section>

      {/* Education */}
      <Section tone="black">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Badge tone="light">My Education</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">Learning That Stays With Me</h2>
            <p className="mt-5 max-w-xl text-white/80">
              Formal education gave me structure. Self-learning gave me momentum. I am still learning — and I treat
              every website as a lesson I can use for the next one.
            </p>
            <ul className="mt-8 grid gap-4">
              {education.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 rounded-xl border border-white/15 p-5">
                  <Icon size={28} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-white/70">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 items-start gap-4">
            <img src="/images/edu-1.webp" alt="A notebook, coffee and laptop under a desk lamp" loading="lazy" className="w-full rounded-xl" />
            <img src="/images/edu-2.webp" alt="" loading="lazy" className="w-full rounded-xl" />
          </div>
        </div>
      </Section>

      {/* Learning journey: a real sequence, so numbered. Scrolls sideways on small screens. */}
      <Section tone="white">
        <Badge>MY LEARNING JOURNEY</Badge>
        <h2 className="mt-5 text-3xl font-bold md:text-5xl">Step By Step, One Skill At A Time</h2>
        <p className="mt-4 max-w-2xl text-neutral-600">
          Nothing here happened overnight. Each step made the next one easier — and more useful.
        </p>
        <ol className="-mx-5 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {journey.map((s) => (
            <li key={s.n} className="w-[85%] shrink-0 snap-center rounded-2xl border border-black/10 p-6 sm:w-[45%] lg:w-auto">
              <span className="text-4xl font-black text-neutral-300">{s.n}</span>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-neutral-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* What I build */}
      <Section tone="ink" id="build">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="grid grid-cols-2 items-start gap-4">
            <img src="/images/build-1.webp" alt="A laptop showing an online shop beside a coffee cup" loading="lazy" className="w-full rounded-xl" />
            <img src="/images/build-2.webp" alt="" loading="lazy" className="w-full rounded-xl" />
          </div>
          <div>
            <Badge tone="light">What I Build</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">Websites Built To Be Used</h2>
            <p className="mt-5 text-white/80">
              I build websites that are easy to open, easy to read, and easy to trust — for people and businesses who
              need a clear presence online.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {builds.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-xl border border-white/15 p-5">
                  <Icon size={28} aria-hidden="true" />
                  <h3 className="mt-3 font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-white/70">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Let&rsquo;s Talk</Badge>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">Want To Work With Me?</h2>
          <p className="mt-5 text-neutral-600">
            I am looking for my first freelance project. If you need a clean, fast and professional website,
            let&rsquo;s talk.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="dark" icon={ArrowRight}>Contact Me</Button>
          </div>
        </div>
      </Section>
    </>
  )
}
