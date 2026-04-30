import { useState } from 'react'

export default function FAQ({ items, eyebrow = 'Frequently Asked', heading = 'Common Questions', subheading }) {
  const [open, setOpen] = useState(0)

  if (!items || items.length === 0) return null

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">{eyebrow}</p>
          <h2 className="font-display text-4xl md:text-5xl text-neutral-900 mb-3">
            {heading}
          </h2>
          <div className="accent-line" />
          {subheading && (
            <p className="font-sans text-neutral-500 max-w-xl mx-auto mt-5 text-sm leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        <ul className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i
            return (
              <li
                key={i}
                className="border-b border-neutral-200 last:border-b-0"
              >
                <button
                  type="button"
                  className="w-full flex items-start justify-between gap-6 py-5 text-left group"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="font-display text-lg md:text-xl text-neutral-900 leading-snug pr-2">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-500 group-hover:border-sage-500 group-hover:text-sage-600 transition-all duration-300 ${
                      isOpen ? 'rotate-45 border-sage-500 text-sage-600' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <line x1="6" y1="2" x2="6" y2="10" />
                      <line x1="2" y1="6" x2="10" y2="6" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-sans text-neutral-500 leading-relaxed text-[15px]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
