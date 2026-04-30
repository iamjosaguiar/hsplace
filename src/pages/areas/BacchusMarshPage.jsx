import SEO from '../../components/SEO'
import ServicePageLayout from '../../components/ServicePageLayout'
import FAQ from '../../components/FAQ'
import Testimonials from '../../components/Testimonials'
import { breadcrumbSchema, faqSchema } from '../../schema'
import { Link } from 'react-router-dom'

const faqItems = [
  {
    q: 'How far is H\'s Place from Bacchus Marsh?',
    a: "We are located at 41 McKenzie St, Melton VIC 3337 — about a 15 minute drive from central Bacchus Marsh via the Western Freeway. Free off-street parking is available right at the salon.",
  },
  {
    q: 'Do you do balayage and blonding for Bacchus Marsh clients?',
    a: 'Absolutely. Most of our colour clients drive in from Bacchus Marsh, Melton, Caroline Springs and Hillside. We are Keune master colourists and specialise in lived-in balayage and clean blondes — designed to grow out beautifully so you can stretch appointments to 12+ weeks between visits.',
  },
  {
    q: 'Do you fit hair extensions for clients from Bacchus Marsh?',
    a: 'Yes. We fit tape-in, hand-tied weft and K-tip extensions and many of our extensions clients drive in from Bacchus Marsh. Move-up appointments are typically every 6–10 weeks depending on the method.',
  },
  {
    q: 'Are you open weekends?',
    a: "Yes — we are open Saturday 9am to 5pm. We also have late-night Thursday and Friday appointments until 9pm if a Saturday booking does not suit your schedule. Closed Sundays and Mondays.",
  },
  {
    q: 'Do you accept Afterpay?',
    a: 'Yes — Afterpay and Zip Pay are both accepted on all services and hair extensions. Bring your phone with the app installed.',
  },
]

export default function BacchusMarshPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Areas Served', href: '/areas/bacchus-marsh' },
    { label: 'Bacchus Marsh', href: '/areas/bacchus-marsh' },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: 'Bacchus Marsh', url: 'https://www.hsplace.com.au/areas/bacchus-marsh' },
  ])
  const faqs = faqSchema(faqItems)

  return (
    <>
      <SEO
        title="Hairdresser Bacchus Marsh — Award-Winning Colour & Cuts at H's Place"
        description="Bacchus Marsh's go-to colour and extension specialists, just 15 minutes away in Melton. Balayage, blonde, foils, hair extensions and precision cuts at H's Place Hair Studio."
        path="/areas/bacchus-marsh"
        schema={[breadcrumbs, faqs]}
      />

      <ServicePageLayout
        eyebrow="Serving Bacchus Marsh, VIC"
        title="The hair salon Bacchus Marsh drives 15 minutes for."
        italicWord="drives 15 minutes for."
        intro="Most of our long-term colour and extension clients live in Bacchus Marsh. The drive is short, the colour work lasts longer between appointments, and the parking is free — three reasons our Bacchus Marsh clients keep coming back."
        crumbs={crumbs}
      />

      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">Why we are worth the drive</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              The closest <span className="italic">specialist</span> colour salon
            </h2>
            <div className="accent-line-left" />
            <p className="font-sans text-neutral-500 leading-relaxed mt-5 mb-4">
              Bacchus Marsh has plenty of cut-and-dry hairdressers, but for proper balayage, blonde correction and extensions work, most clients head west — either to Melbourne (45+ minutes) or to us in Melton (15 minutes).
            </p>
            <p className="font-sans text-neutral-500 leading-relaxed">
              We have been Melton's blonde and balayage specialists since 2004 and the freeway run from Bacchus Marsh is the easy part of the day.
            </p>
          </div>

          <ul className="bg-white rounded-sm border border-neutral-100 p-7 space-y-4">
            {[
              ['Drive time', '15 minutes via Western Freeway / Bacchus Marsh Rd'],
              ['Address', '41 McKenzie St, Melton VIC 3337'],
              ['Parking', 'Free off-street parking on site'],
              ['Open Saturday', '9am – 5pm'],
              ['Late-night', 'Thu & Fri until 9pm'],
              ['Specialties', 'Balayage, blonde, foils, hair extensions'],
            ].map(([label, value]) => (
              <li key={label} className="flex flex-col gap-1 pb-3 border-b border-neutral-100 last:border-b-0 last:pb-0">
                <span className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600">{label}</span>
                <span className="font-sans text-neutral-700 text-[15px]">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14 reveal">
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">Popular with our Bacchus Marsh clients</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-3">
              Most-booked services
            </h2>
            <div className="accent-line" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Balayage & blonde', href: '/services/hair-colour', body: 'Hand-painted, lived-in colour. Olaplex protected. Designed to grow out softly so you can stretch appointments.' },
              { title: 'Hair extensions', href: '/services/hair-extensions', body: 'Tape-in, hand-tied weft and K-tip — premium remy hair, colour-matched in salon.' },
              { title: 'Cut & restyle', href: '/services/cut-styling', body: 'Precision cuts and restyles tailored to your face shape and hair type. Includes shampoo and finish.' },
            ].map((s) => (
              <article key={s.title} className="bg-neutral-50 rounded-sm p-7">
                <h3 className="font-display text-xl text-neutral-900 mb-3">{s.title}</h3>
                <p className="font-sans text-neutral-500 leading-relaxed text-sm mb-4">{s.body}</p>
                <Link
                  to={s.href}
                  className="font-sans text-xs tracking-[0.12em] uppercase text-neutral-900 hover:text-sage-600 inline-flex items-center gap-2"
                >
                  Learn more
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQ
        items={faqItems}
        eyebrow="Bacchus Marsh FAQ"
        heading="Bacchus Marsh client questions"
      />
      <Testimonials />
    </>
  )
}
