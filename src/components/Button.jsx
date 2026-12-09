import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors'

const variants = {
  light: 'bg-white text-black hover:bg-neutral-200',
  dark: 'bg-black text-white hover:bg-neutral-800',
  outline: 'border border-white/50 text-white hover:bg-white hover:text-black',
}

export default function Button({ to, href, variant = 'light', icon: Icon, children, className = '', ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {Icon && <Icon size={16} aria-hidden="true" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }

  const external = href && /^https?:/.test(href)
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {content}
    </a>
  )
}
