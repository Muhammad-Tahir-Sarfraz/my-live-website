import { ArrowRight, CalendarClock, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Accordion from '../components/Accordion'
import Button from '../components/Button'
import ContactForm from '../components/ContactForm'
import Section, { Badge, PageHero } from '../components/Section'
import usePageTitle from '../components/usePageTitle'
import './Contact.css'
import { faqs, site } from '../data/site'

const details = [
  { icon: Phone, label: 'Phone', value: site.phoneDisplay, note: 'Call / WhatsApp', href: `tel:${site.phoneHref}` },
  { icon: Mail, label: 'Email', value: site.email, note: 'For project details', href: `mailto:${site.email}` },
  { icon: MapPin, label: 'Location', value: site.city, note: 'Working online' },
  { icon: CalendarClock, label: 'Availability', value: 'Monday – Saturday', note: 'Reply within 24 hours' },
]

const steps = [
  { title: 'You Send Message', text: 'Share your idea, timeline, business goals, and the kind of website you need.' },
  { title: 'I Reply Within 24 Hours', text: 'You get a clear reply with next steps and any questions I have.' },
  { title: 'We Discuss Project & Start', text: 'We agree on scope and direction, then your project moves forward.' },
]

const trust = [
  'Fast Reply Within 24 Hours',
  'Clear Pricing No Hidden Charges',
  'Guaranteed On-Time Delivery',
  'Dedicated Post-Launch Support',
]

export default function Contact() {
  usePageTitle('Contact')

  return (
    <>
      <PageHero
        name="contact"
        aside={<img src="/images/contact-hero.webp" alt={`${site.shortName} with laptops showing websites`} className="w-full rounded-2xl" fetchpriority="high" />}
      >
        <Badge tone="glass">CONTACT ME</Badge>
        <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">Let&rsquo;s Work Together</h1>
        <p className="mt-6 max-w-xl text-white/80">
          Have a project idea, need a website, or just want to discuss? I&rsquo;m available for freelance work and
          collaborations. Send me a message and I&rsquo;ll get back to you within 24 hours.
        </p>
        <p className="mt-6 inline-block rounded-xl bg-white px-4 py-3 text-sm font-medium text-black">
          Looking for my first freelance project — let&rsquo;s start with yours.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#my-contact" icon={ArrowRight}>Send a Message</Button>
          <Button href={`tel:${site.phoneHref}`} variant="outline" icon={Phone}>Call Now</Button>
        </div>
      </PageHero>

      <Section tone="gray" id="my-contact">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Badge>Contact</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">Get In Touch</h2>
            <p className="mt-4 max-w-xl text-neutral-700">
              Tell me about your website, your goals, and your timeline. I&rsquo;ll keep the next steps simple and clear.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {details.map(({ icon: Icon, label, value, note, href }) => {
                const inner = (
                  <>
                    <Icon size={22} aria-hidden="true" />
                    <span className="mt-3 block text-sm text-neutral-500">{label}</span>
                    <span className="block break-words font-bold">{value}</span>
                    <span className="block text-sm text-neutral-600">{note}</span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="block h-full rounded-xl bg-white p-5 transition-shadow hover:shadow-md">
                        {inner}
                      </a>
                    ) : (
                      <div className="h-full rounded-xl bg-white p-5">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`tel:${site.phoneHref}`} variant="dark" icon={Phone}>Tap to call</Button>
              <Button href={site.whatsapp} variant="dark" icon={MessageCircle}>WhatsApp Me</Button>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <Section tone="black">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Badge tone="glass">SIMPLE PROCESS</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">What Happens Next</h2>
          </div>
          <p className="max-w-md text-white/70">No complicated process. Just a clear conversation and a strong starting point.</p>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-white/10 p-6">
              <span className="text-3xl font-black text-white/40">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Badge>FAQ</Badge>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">Questions, Answered.</h2>
            <p className="mt-4 text-neutral-600">
              Quick answers before we start. If your question is not here, send me a message.
            </p>
            <div className="mt-8">
              <Button href="#my-contact" variant="dark" icon={ArrowRight}>Ask a Question</Button>
            </div>
          </div>
          <Accordion items={faqs} />
        </div>
      </Section>

      <Section tone="black">
        <h2 className="text-3xl font-bold md:text-5xl">Why Clients Trust Me</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <li key={t} className="flex items-start gap-3 rounded-xl bg-white/10 p-5">
              <CheckCircle2 size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span className="font-medium">{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>READY WHEN YOU ARE</Badge>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">Ready To Build Your Website?</h2>
          <p className="mt-5 text-neutral-600">
            Your first step is a simple conversation. Let&rsquo;s turn your idea into a clean, fast website.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={`tel:${site.phoneHref}`} variant="dark" icon={Phone}>Call Now: {site.phoneDisplay}</Button>
            <Button href={`mailto:${site.email}`} variant="outline" className="!border-black !text-black hover:!bg-black hover:!text-white" icon={Mail}>Email Me</Button>
          </div>
        </div>
      </Section>
    </>
  )
}
