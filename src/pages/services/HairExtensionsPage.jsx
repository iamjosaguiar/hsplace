import SEO from '../../components/SEO'
import ServicePageLayout from '../../components/ServicePageLayout'
import FAQ from '../../components/FAQ'
import Testimonials from '../../components/Testimonials'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../schema'

const methods = [
  {
    name: 'Tape-In Extensions',
    summary: 'Lightweight wefts pre-bonded with medical-grade tape. Discreet, fast to apply, and gentle on natural hair.',
    suits: 'Fine to medium hair, clients wanting volume without commitment.',
    longevity: '6–8 weeks per move-up · 8–12 months per set with care',
    upkeep: 'Move-up every 6–8 weeks',
  },
  {
    name: 'Hand-Tied & Beaded Wefts',
    summary: 'Custom-fitted wefts sewn or beaded onto a row of micro-beads. The most natural-looking method for thick, full coverage.',
    suits: 'Medium to thick hair, clients chasing seamless length and density.',
    longevity: '8–10 weeks per move-up · 10–14 months per set with care',
    upkeep: 'Move-up every 8–10 weeks',
  },
  {
    name: 'K-Tip / Keratin Bonds',
    summary: 'Individual keratin-bonded strands for ultra-targeted placement. Brilliant for fringe, face-framing pieces and hairlines.',
    suits: 'Most hair types, clients who want individual strand-by-strand placement.',
    longevity: '3–4 months per set',
    upkeep: 'Removal and reinstall at end of cycle',
  },
]

const faqItems = [
  {
    q: 'Which extension method is right for my hair?',
    a: 'It depends on your hair density, lifestyle and goals. Tape-ins suit fine-to-medium hair and clients wanting flexibility. Hand-tied wefts give the most natural full-density look on medium-to-thick hair. K-tips are ideal for targeted face-framing or fringe blending. Every new client starts with a free consultation so we can match the method to your hair type.',
  },
  {
    q: 'How much do hair extensions cost in Melton?',
    a: 'Pricing depends on the method, length and amount of hair required for your goal. Tape-in sets typically start from $400 application + hair, hand-tied wefts from $600 application + hair, and K-tips are quoted per strand. Your consultation gives you a fixed all-inclusive quote before any commitment.',
  },
  {
    q: 'Do you colour-match the extensions to my hair?',
    a: 'Yes. We use premium remy hair and colour-match every set in-salon. If your shade is between two stock colours we tone, gloss or balayage the wefts before installation so they blend seamlessly with your natural hair.',
  },
  {
    q: 'How long do hair extensions last?',
    a: 'With proper home care: tape-in hair lasts around 8–12 months, hand-tied wefts 10–14 months and K-tips around 3–4 months per set. Move-up appointments (where we shift the wefts back up to the root) extend the life of the hair between full reinstalls.',
  },
  {
    q: 'Will extensions damage my hair?',
    a: 'When fitted and removed correctly, no. We use sulphate-free aftercare, gentle removal solvents and never overload your natural hair density. Damage almost always comes from cheap installs, over-tight beads or skipped move-ups — none of which we do.',
  },
  {
    q: 'Do I need a consultation first?',
    a: 'Yes — for new sets, a complimentary 20-minute consultation is required so we can assess your hair, agree on length and density, colour-match, and order the right hair. Move-ups for existing clients can be booked directly online.',
  },
  {
    q: 'Do you offer Afterpay or Zip for hair extensions?',
    a: 'Yes. We accept Afterpay and Zip Pay so you can break the cost into instalments. Bring your phone with the app installed on the day of installation.',
  },
]

export default function HairExtensionsPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Hair Extensions', href: '/services/hair-extensions' },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: 'Services', url: 'https://www.hsplace.com.au/services' },
    { name: 'Hair Extensions', url: 'https://www.hsplace.com.au/services/hair-extensions' },
  ])
  const faqs = faqSchema(faqItems)
  const service = serviceSchema({
    name: 'Hair Extensions',
    description:
      'Premium tape-in, hand-tied weft and K-tip hair extensions in Melton. Colour-matched remy hair fitted by experienced extension specialists.',
    slug: 'hair-extensions',
    serviceType: 'Hair Extensions',
  })

  return (
    <>
      <SEO
        title="Hair Extensions Melton — Tape, Weft & K-Tip Specialists"
        description="Premium hair extensions in Melton. Tape-in, hand-tied weft and K-tip methods, colour-matched remy hair, fitted by experienced specialists at H's Place. Free consultation."
        path="/services/hair-extensions"
        schema={[service, breadcrumbs, faqs]}
      />

      <ServicePageLayout
        eyebrow="Premium Hair Extensions in Melton"
        title="Length, volume &amp; movement — without the damage."
        italicWord="without the damage."
        intro="At H's Place we fit tape-in, hand-tied weft and K-tip extensions using premium remy hair, colour-matched in-salon and applied by stylists who do this every week — not occasionally."
        crumbs={crumbs}
      />

      {/* Methods */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-14 reveal">
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">Three methods, one goal</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Choose the method that matches <span className="italic">your hair</span>
            </h2>
            <p className="font-sans text-neutral-500 leading-relaxed">
              No two heads of hair are the same. Each method below has a sweet spot — your consultation pinpoints which one will give you the most natural, lowest-maintenance result.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {methods.map((m) => (
              <article key={m.name} className="bg-white rounded-sm p-8 border border-neutral-100">
                <h3 className="font-display text-2xl text-neutral-900 mb-3">{m.name}</h3>
                <p className="font-sans text-neutral-500 leading-relaxed text-sm mb-5">
                  {m.summary}
                </p>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600 mb-1">Best for</dt>
                    <dd className="font-sans text-neutral-700">{m.suits}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600 mb-1">Longevity</dt>
                    <dd className="font-sans text-neutral-700">{m.longevity}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600 mb-1">Upkeep</dt>
                    <dd className="font-sans text-neutral-700">{m.upkeep}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14 reveal">
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">How it works</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-3">
              Your extensions journey
            </h2>
            <div className="accent-line" />
          </div>

          <ol className="grid md:grid-cols-4 gap-6">
            {[
              { n: '01', t: 'Free consultation', d: '20 minutes in-salon. We assess your hair, talk goals and agree on method, length and density.' },
              { n: '02', t: 'Colour match & order', d: 'Premium remy hair ordered in your shade. We pre-tone or balayage the wefts if needed.' },
              { n: '03', t: 'Install & blend cut', d: '2–4 hour install depending on method. Always finished with a complimentary blend cut and style.' },
              { n: '04', t: 'Aftercare & move-ups', d: 'You leave with a written aftercare plan and your first move-up booked.' },
            ].map((step) => (
              <li key={step.n} className="bg-neutral-50 rounded-sm p-6">
                <p className="font-display text-3xl italic text-sage-400 mb-3">{step.n}</p>
                <h3 className="font-display text-xl text-neutral-900 mb-2">{step.t}</h3>
                <p className="font-sans text-neutral-500 text-sm leading-relaxed">{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">Why H's Place</p>
              <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
                Melton's <span className="italic">extension specialists</span> since 2004
              </h2>
              <div className="accent-line-left" />
              <p className="font-sans text-neutral-500 leading-relaxed mt-5">
                We've been fitting extensions in Melton for over two decades. That experience matters — the difference between a great install and a damaging one is technique, tension and aftercare, not the hair itself.
              </p>
            </div>
            <ul className="space-y-4">
              {[
                'Premium double-drawn remy hair only — no synthetic, no Bellami knockoffs.',
                'Colour-matched in-salon by Keune master colourists.',
                'Tape, hand-tied weft and K-tip — all three methods under one roof.',
                'Complimentary blend cut included with every install.',
                'Written aftercare plan and sulphate-free product recommendations.',
                'Afterpay and Zip Pay accepted.',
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
              Book a Consultation
            </a>
          </div>
        </div>
      </section>

      <FAQ
        items={faqItems}
        eyebrow="Hair Extensions FAQ"
        heading="Everything you wanted to ask"
        subheading="Honest answers to the questions we hear at every consultation."
      />
      <Testimonials />
    </>
  )
}
