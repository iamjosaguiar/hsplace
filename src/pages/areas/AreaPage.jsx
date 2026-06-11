import { useParams, Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import ServicePageLayout from '../../components/ServicePageLayout'
import FAQ from '../../components/FAQ'
import Testimonials from '../../components/Testimonials'
import { breadcrumbSchema, faqSchema } from '../../schema'
import { areas } from '../../data/areas'
import NotFoundPage from '../NotFoundPage'

export default function AreaPage() {
  const { slug } = useParams()
  const data = areas[slug]
  if (!data) return <NotFoundPage />

  const path = `/areas/${slug}`
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: data.suburb, href: path },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: data.suburb, url: `https://www.hsplace.com.au${path}` },
  ])
  const faqs = faqSchema(data.faqs)

  return (
    <>
      <SEO
        title={data.title}
        description={data.description}
        path={path}
        schema={[breadcrumbs, faqs]}
      />

      <ServicePageLayout
        eyebrow={data.eyebrow}
        title={data.hero}
        italicWord={data.italicWord}
        intro={data.intro}
        crumbs={crumbs}
      />

      {/* Why */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">
              {data.whyEyebrow}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              {data.whyHeading.split(data.whyItalic).map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="italic">{data.whyItalic}</span>
                  )}
                </span>
              ))}
            </h2>
            <div className="accent-line-left" />
            {data.whyBody.map((p, i) => (
              <p
                key={i}
                className={`font-sans text-neutral-500 leading-relaxed ${
                  i === 0 ? 'mt-5 mb-4' : ''
                }`}
              >
                {p}
              </p>
            ))}
          </div>

          <ul className="bg-white rounded-sm border border-neutral-100 p-7 space-y-4">
            {data.info.map(([label, value]) => (
              <li
                key={label}
                className="flex flex-col gap-1 pb-3 border-b border-neutral-100 last:border-b-0 last:pb-0"
              >
                <span className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600">
                  {label}
                </span>
                <span className="font-sans text-neutral-700 text-[15px]">
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Most-booked services */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14 reveal">
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">
              Popular with our {data.suburb} clients
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-3">
              Most-booked services
            </h2>
            <div className="accent-line" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {data.services.map((s) => (
              <article key={s.title} className="bg-neutral-50 rounded-sm p-7">
                <h3 className="font-display text-xl text-neutral-900 mb-3">{s.title}</h3>
                <p className="font-sans text-neutral-500 leading-relaxed text-sm mb-4">
                  {s.body}
                </p>
                <Link
                  to={s.href}
                  className="font-sans text-xs tracking-[0.12em] uppercase text-neutral-900 hover:text-sage-600 inline-flex items-center gap-2"
                >
                  Learn more
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://www.fresha.com/a/hs-place-hair-studio-melbourne-41-mckenzie-street-t25aszmx/booking?menu=true"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary font-sans font-medium text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-sm inline-block"
            >
              Book a {data.suburb} Appointment
            </a>
          </div>
        </div>
      </section>

      <FAQ
        items={data.faqs}
        eyebrow={data.faqEyebrow}
        heading={data.faqHeading}
      />
      <Testimonials />
    </>
  )
}
