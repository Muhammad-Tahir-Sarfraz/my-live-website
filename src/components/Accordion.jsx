import { useState } from 'react'
import { Plus } from 'lucide-react'

// Items start closed, matching the "auto close accordion" snippet in the WordPress site.
export default function Accordion({ items }) {
  const [open, setOpen] = useState(null)

  return (
    <div className="divide-y divide-black/15 border-y border-black/15">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium"
              >
                {item.q}
                <Plus
                  size={20}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8 text-neutral-700">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
