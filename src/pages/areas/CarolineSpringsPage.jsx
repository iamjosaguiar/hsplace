import SEO from '../../components/SEO'
import ServicePageLayout from '../../components/ServicePageLayout'
import FAQ from '../../components/FAQ'
import Testimonials from '../../components/Testimonials'
import { breadcrumbSchema, faqSchema } from '../../schema'
import { Link } from 'react-router-dom'

const faqItems = [
  {
    q: "How far is H's Place from Caroline Springs?",
    a: 'We are located at 41 McKenzie St, Melton VIC 3337 — about a 15–20 minute drive from Caroline Springs depending on time of day. Free off-street parking is available right at the salon.',
  },
  {
    q: 'Do you do balayage and blonde for Caroline Springs clients?',
    a: 'Yes — many of our regular colour clients come from Caroline Springs. We are Keune master colourists and our specialty is lived-in balayage and clean blondes that grow out softly so you can stretch appointments to 12+ weeks.',
  },
  {
    q: 'Do you fit hair extensions for Caroline Springs clients?',
    a: 'Yes. Tape-in, hand-tied weft and K-tip extensions are all available, and a good portion of our extensions clients drive in from Caroline Springs and Hillside.',
  },
  {
    q: 'Are you open weekends?',
    a: 'Yes — we are open Saturday 9am to 5pm. We also offer late-night Thursday and Friday appointments until 9pm.',
  },
  {
    q: 'Is parking easy?',
    a: 'Yes — free off-street parking is available right at the salon. No paid parking, no time limits.',
  },
]

export default function CarolineSpringsPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Caroline Springs', href: '/areas/caroline-springs' },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: 'Caroline Springs', url: 'https://www.hsplace.com.au/areas/caroline-springs' },
  ])
  const faqs = faqSchema(faqItems)

  return (
    <>
      <SEO
        title="Hairdresser Caroline Springs — Balayage & Extensions at H's Place"
        description="Caroline Springs' go-to balayage and hair extensions specialists, just 15–20 minutes away in Melton. Keune master colourists, premium hair extensions, free parking."
        path="/areas/caroline-springs"
        schema={[breadcrumbs, faqs]}
      />

      <ServicePageLayout
        eyebrow="Serving Caroline Springs, VIC"
        title="A short drive for proper specialist colour."
        italicWord="proper specialist colour."
        intro="Caroline Springs has the convenience but not the colour specialists. Our regular colour and extensions clients from Caroline Springs make the 15–20 minute drive to Melton because the work lasts longer and the parking is easier."
        crumbs={crumbs}
      />

      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">Why our Caroline Springs clients keep coming back</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              The colour <span className="italic">actually grows out</span>
            </h2>
            <div className="accent-line-left" />
            <p className="font-sans text-neutral-500 leading-relaxed mt-5 mb-4">
              The most common feedback we hear from new Caroline Springs clients is that their last salon's colour looked great for two weeks then went brassy. We design balayage and blonde work to grow out softly — so the eight-week mark still looks intentional, not faded.
            </p>
            <p className="font-sans text-neutral-500 leading-relaxed">
              Add Olaplex bond protection on every lift service and Keune master colourists on every chair, and the result is colour that holds its tone and condition.
            </p>
          </div>

          <ul className="bg-white rounded-sm border border-neutral-100 p-7 space-y-4">
            {[
              ['Drive time', '15–20 minutes via Western Hwy or Western Freeway'],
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
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">Popular with Caroline Springs clients</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-3">
              Most-booked services
            </h2>
            <div className="accent-line" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Balayage & blonde', href: '/services/hair-colour', body: 'Hand-painted, lived-in colour designed to grow out softly. Olaplex protected on every lift.' },
              { title: 'Hair extensions', href: '/services/hair-extensions', body: 'Tape-in, hand-tied weft and K-tip extensions. Colour-matched in-salon.' },
              { title: 'Cut & restyle', href: '/services/cut-styling', body: 'Precision cuts and restyles. Shampoo, scalp massage and blow-wave finish included.' },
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
        eyebrow="Caroline Springs FAQ"
        heading="Caroline Springs client questions"
      />
      <Testimonials />
    </>
  )
}
