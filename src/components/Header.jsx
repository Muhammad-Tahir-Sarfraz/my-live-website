import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav, site } from '../data/site'
import Button from './Button'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  const linkCls = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-white ${isActive ? 'text-white' : 'text-white/70'}`

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black">
      <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-5 py-3">
        <Link to="/" aria-label={`${site.shortName} – home`}>
          <img src="/images/logo.webp" alt={`${site.shortName} – ${site.role}`} className="h-9 w-auto md:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkCls}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={site.whatsapp}>Hire me</Button>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block border-b border-white/10 py-3 text-base ${isActive ? 'text-white' : 'text-white/70'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button href={site.whatsapp} className="mt-5 w-full">
            Hire me
          </Button>
        </nav>
      )}
    </header>
  )
}
