import { useState } from 'react'
import { site } from '../data/site'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

const field =
  'w-full rounded-lg border border-black/20 bg-white px-4 py-3 text-black placeholder:text-neutral-400 focus:border-black'

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (!ENDPOINT) {
      // No backend configured: hand the message to the visitor's email app.
      const body = `Name: ${data.name}\nPhone: ${data.phone || '-'}\nEmail: ${data.email}\nWebsite type: ${data.website}\n\n${data.message}`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Website enquiry from ' + data.name)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl bg-white p-6 text-black shadow-sm md:p-8">
      <div>
        <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium">
          First name <span aria-hidden="true">*</span>
        </label>
        <input id="cf-name" name="name" required autoComplete="given-name" placeholder="First name here" className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-medium">
            Phone
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number" className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium">
            Email <span aria-hidden="true">*</span>
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="Email here" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-site" className="mb-1.5 block text-sm font-medium">
          Website type <span aria-hidden="true">*</span>
        </label>
        <input id="cf-site" name="website" required placeholder="Business, portfolio, online store…" className={field} />
      </div>
      <div>
        <label htmlFor="cf-msg" className="mb-1.5 block text-sm font-medium">
          Comments / questions <span aria-hidden="true">*</span>
        </label>
        <textarea id="cf-msg" name="message" required rows={5} placeholder="Comments" className={field} />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      <p role="status" aria-live="polite" className="text-sm">
        {status === 'sent' && 'Message sent. I will reply within 24 hours.'}
        {status === 'error' &&
          `The message could not be sent. Please try again, or email ${site.email} directly.`}
      </p>
    </form>
  )
}
