import SEO from '../../components/SEO'
import ServicePageLayout from '../../components/ServicePageLayout'
import FAQ from '../../components/FAQ'
import Testimonials from '../../components/Testimonials'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../schema'

const treatments = [
  {
    name: 'Balayage',
    summary: 'Hand-painted, lived-in colour. Brighter ends, softer roots, no harsh regrowth line.',
    detail: 'Our signature service. Designed to grow out beautifully — most clients only need a refresh every 12–16 weeks.',
  },
  {
    name: 'Foils & Highlights',
    summary: 'Precision foils for high-impact lift, fine ribbons or full head brightening.',
    detail: 'Used solo or layered with balayage for dimension. Perfect when you want that extra punch around the face.',
  },
  {
    name: 'Blonde Specialist',
    summary: 'Cool blondes, warm honey, baby-light, icy. We are blonding specialists at heart.',
    detail: "Olaplex protected. Clean, even, never brassy. Bring your inspo pics — we'll tell you honestly what is achievable in one session.",
  },
  {
    name: 'Toning & Glossing',
    summary: 'In-between maintenance to keep blondes bright and brunettes glossy.',
    detail: 'Quick 60-minute appointment. Ideal between full colour services to keep hair looking fresh.',
  },
  {
    name: 'Colour Correction',
    summary: 'Fixing box-dye, brassy blondes, banding and uneven previous colour work.',
    detail: 'Always starts with a free in-person consultation. Quoted as a fixed package, never open-ended.',
  },
  {
    name: 'Creative Colour',
    summary: 'Pastels, copper, ash, vivid panels and money piece work.',
    detail: "For when standard colour just won't cut it. Patch test required for sensitive scalps.",
  },
]

const faqItems = [
  {
    q: 'How much does balayage cost in Melton?',
    a: "Balayage at H's Place starts from $220 for partial and $290+ for full balayage with toner, gloss and blow-wave. Long or thick hair carries a small additional charge — your stylist will quote you in person before any colour is mixed.",
  },
  {
    q: 'How long does a colour appointment take?',
    a: 'Plan for 2–3 hours for foils or balayage including the toner, treatment and blow-wave. Colour corrections can take 4–6 hours and are sometimes split across two sessions to protect the hair.',
  },
  {
    q: 'Do you offer free consultations?',
    a: "Yes — for any first-time colour or correction we offer a complimentary 15–20 minute in-salon consultation. Bring inspo photos on your phone. We'll honestly assess what is achievable in one visit and what may need to be staged.",
  },
  {
    q: 'Are you Keune colourists?',
    a: 'Yes. We are Keune master colourists. Keune is a Dutch professional colour brand known for clean tones, low-PPD options and exceptional grey coverage. We also use Olaplex bond protection on every lift service.',
  },
  {
    q: 'Can I go from dark to blonde in one session?',
    a: 'Sometimes — it depends on your starting colour, hair history and condition. For most clients lifting from a level 4 or darker we recommend a staged approach over 2–3 sessions to keep the hair healthy. Honest expectation-setting is part of every consultation.',
  },
  {
    q: 'Do you cover greys?',
    a: "Absolutely. Keune's permanent line gives 100% grey coverage with low ammonia. We also offer dimensional grey-blending if you'd rather not commit to a full root touch-up every six weeks.",
  },
  {
    q: 'Is your colour vegan or ammonia-free?',
    a: "We carry Keune So Pure (low-ammonia, vegan-friendly) and standard Keune permanent. Let your stylist know your preference at booking — we'll match you with the right line.",
  },
]

export default function HairColourPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Hair Colour & Balayage', href: '/services/hair-colour' },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: 'Services', url: 'https://www.hsplace.com.au/services' },
    { name: 'Hair Colour & Balayage', url: 'https://www.hsplace.com.au/services/hair-colour' },
  ])
  const faqs = faqSchema(faqItems)
  const service = serviceSchema({
    name: 'Hair Colour & Balayage',
    description:
      'Balayage, foils, blonde colouring and creative colour by Keune master colourists in Melton. Olaplex bond protection on every lift service.',
    slug: 'hair-colour',
    serviceType: 'Hair Colouring',
  })

  return (
    <>
      <SEO
        title="Hair Colour & Balayage Melton — Keune Master Colourists"
        description="Balayage, foils, blonde colour and creative colour by Keune master colourists at H's Place Hair Studio Melton. Olaplex protected. Free consultations for new clients."
        path="/services/hair-colour"
        schema={[service, breadcrumbs, faqs]}
      />

      <ServicePageLayout
        eyebrow="Hair Colour & Balayage in Melton"
        title="Lived-in colour by Keune master colourists."
        italicWord="Keune master colourists."
        intro="Balayage, foils, blonde and creative colour. Two decades of colour work, Olaplex bond protection on every lift service, and an honest consultation before any colour is mixed."
        crumbs={crumbs}
      />

      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-14 reveal">
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">What we colour</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Every shade from <span className="italic">subtle to statement</span>
            </h2>
            <p className="font-sans text-neutral-500 leading-relaxed">
              Whether you want a soft refresh, a clean blonde or a complete colour reset, we will tell you honestly what is achievable in one session — and what is worth staging for the health of your hair.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {treatments.map((t) => (
              <article key={t.name} className="bg-white p-7 rounded-sm border border-neutral-100">
                <h3 className="font-display text-xl text-neutral-900 mb-2">{t.name}</h3>
                <p className="font-sans text-sage-700 text-sm mb-3">{t.summary}</p>
                <p className="font-sans text-neutral-500 text-sm leading-relaxed">{t.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">The colour difference</p>
              <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
                Why our colour <span className="italic">grows out properly</span>
              </h2>
              <div className="accent-line-left" />
              <p className="font-sans text-neutral-500 leading-relaxed mt-5">
                Most clients tell us the same thing about their last salon: the colour looked good for the first three weeks, then it went brassy or blocky. We design colour around the way it grows out — and around your real-life appointment cadence.
              </p>
            </div>
            <ul className="space-y-4">
              {[
                'Olaplex bond protection on every lift service — non-negotiable.',
                'Keune master colourist team with two decades of Melton experience.',
                'Honest consultation: we will tell you if your goal needs more than one session.',
                'Soft regrowth blends so you can stretch appointments to 12+ weeks.',
                'Toner and gloss included with every full colour, not charged extra.',
                'Free in-salon consultations for first-time and correction clients.',
              ].map((point) => (
                <li key={point} className="flex gap-3 items-start">
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-sage-500 mt-2.5" />
                  <span className="font-sans text-neutral-600 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center mt-14">
            <a
              href="https://www.fresha.com/a/hs-place-hair-studio-melbourne-41-mckenzie-street-t25aszmx/booking?menu=true"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary font-sans font-medium text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-sm inline-block"
            >
              Book a Colour Appointment
            </a>
          </div>
        </div>
      </section>

      <FAQ
        items={faqItems}
        eyebrow="Hair Colour FAQ"
        heading="Common colour questions"
        subheading="The questions we hear most often during consultations."
      />
      <Testimonials />
    </>
  )
}
