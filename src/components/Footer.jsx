import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { nav, site, socials } from '../data/site'
import SocialIcon from './SocialIcon'

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-site gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/images/logo.webp" alt={site.shortName} className="h-10 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-white/70">
            Building modern &amp; fast websites. Available for freelance projects.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid gap-2 text-sm">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-white/70 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-wrap items-start gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white hover:text-black"
              >
                <SocialIcon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-site flex-col gap-3 px-5 py-5 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-2 hover:text-white">
            <Phone size={14} aria-hidden="true" />
            Let&rsquo;s work together – call now: {site.phoneDisplay}
          </a>
          <p>
            &copy; {new Date().getFullYear()} {site.domain}
          </p>
        </div>
      </div>
    </footer>
  )
}
