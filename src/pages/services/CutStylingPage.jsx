import SEO from '../../components/SEO'
import ServicePageLayout from '../../components/ServicePageLayout'
import FAQ from '../../components/FAQ'
import Testimonials from '../../components/Testimonials'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../schema'

const cutTypes = [
  {
    name: 'Precision Womens Cut',
    summary: 'Tailored to your face shape, hair density and lifestyle.',
    detail: 'Includes shampoo, scalp massage, blow-wave finish and styling advice you can actually replicate at home.',
  },
  {
    name: 'Restyle & Transformation',
    summary: 'A change of length, shape or direction. Bring your inspo pics.',
    detail: 'Includes consultation, restyle cut, blow-wave and styling. Best paired with a colour appointment for a full reset.',
  },
  {
    name: 'Mens & Boys',
    summary: 'Sharp scissor cuts, fades, classic shapes and beard tidy-ups.',
    detail: 'Quick, comfortable appointments. Suit straight, curly or textured hair.',
  },
  {
    name: 'Blow-Dry & Styling',
    summary: 'Sleek, voluminous, beachy or curled — everyday or event-ready.',
    detail: 'Perfect mid-week refresh or pre-event glam. Add tongs or hot rollers for occasion styling.',
  },
  {
    name: 'Special Occasion / Up-Style',
    summary: 'Wedding, formal, races or photoshoot styling.',
    detail: 'Consultations and trial runs available for brides. Sets fast and lasts the night.',
  },
  {
    name: 'Kids Cuts',
    summary: 'Friendly, calm appointments for young clients.',
    detail: 'Booked at quieter times so first cuts and sensory-aware kids feel comfortable.',
  },
]

const faqItems = [
  {
    q: 'How much is a haircut at H\'s Place Melton?',
    a: 'Womens cuts start from $65, restyle cuts from $85, mens cuts from $35 and kids cuts from $30. Long-hair surcharges may apply on dense or below-shoulder hair — your stylist will quote in person.',
  },
  {
    q: 'Do you offer walk-in haircuts?',
    a: "We accept walk-ins when we have availability, but appointments are strongly recommended — especially Thursdays, Fridays and Saturdays. Online booking via Fresha is the fastest way to lock in a slot.",
  },
  {
    q: 'How often should I get a haircut?',
    a: 'Most clients book every 6–8 weeks for short cuts and 10–14 weeks for long hair. Bobs and pixies hold their shape best with a 4–6 week trim. We will recommend a cadence at your first appointment.',
  },
  {
    q: 'Can I bring inspo photos?',
    a: 'Please do — photos help us understand the shape and finish you are after. We will give you an honest assessment of how it will translate to your hair type and face shape.',
  },
  {
    q: 'Do you do bridal hair?',
    a: 'Yes. We do bridal styling for the bride, bridal party and mother of the bride. Trials are recommended 4–6 weeks before the wedding. Get in touch via the contact page for bridal package pricing.',
  },
  {
    q: 'Do mens cuts include a wash?',
    a: 'Yes — every cut at H\'s Place includes a shampoo, condition and scalp massage. Price-list inclusions are the same for womens, mens and kids cuts.',
  },
]

export default function CutStylingPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Cut & Styling', href: '/services/cut-styling' },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: 'Services', url: 'https://www.hsplace.com.au/services' },
    { name: 'Cut & Styling', url: 'https://www.hsplace.com.au/services/cut-styling' },
  ])
  const faqs = faqSchema(faqItems)
  const service = serviceSchema({
    name: 'Cut & Styling Services',
    description:
      'Precision haircuts, restyles, blow-dries and special-occasion styling for women, men and kids in Melton.',
    slug: 'cut-styling',
    serviceType: 'Hair Cutting & Styling',
  })

  return (
    <>
      <SEO
        title="Haircut Melton — Womens, Mens, Kids Cut & Style at H's Place"
        description="Precision haircuts, restyles, blow-dries and special-occasion styling at H's Place Melton. Womens, mens and kids cuts. Wash, blow-wave and finish included."
        path="/services/cut-styling"
        schema={[service, breadcrumbs, faqs]}
      />

      <ServicePageLayout
        eyebrow="Cut & Styling in Melton"
        title="Precision cuts, designed to grow out beautifully."
        italicWord="grow out beautifully."
        intro="Womens, mens and kids cutting, restyles, blow-dries and event styling. Every appointment includes a shampoo, scalp massage and finish so you walk out salon-ready."
        crumbs={crumbs}
      />

      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-14 reveal">
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-4">What we cut</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-4">
              Every cut, <span className="italic">tailored to you</span>
            </h2>
            <p className="font-sans text-neutral-500 leading-relaxed">
              We design cuts around your hair type, face shape and lifestyle — the kind of cut that still looks polished six weeks in, not just on the day.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cutTypes.map((c) => (
              <article key={c.name} className="bg-white p-7 rounded-sm border border-neutral-100">
                <h3 className="font-display text-xl text-neutral-900 mb-2">{c.name}</h3>
                <p className="font-sans text-sage-700 text-sm mb-3">{c.summary}</p>
                <p className="font-sans text-neutral-500 text-sm leading-relaxed">{c.detail}</p>
              </article>
            ))}
          </div>

          <div className="text-center mt-14">
            <a
              href="https://www.fresha.com/a/hs-place-hair-studio-melbourne-41-mckenzie-street-t25aszmx/booking?menu=true"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary font-sans font-medium text-xs tracking-[0.12em] uppercase px-8 py-4 rounded-sm inline-block"
            >
              Book a Cut
            </a>
          </div>
        </div>
      </section>

      <FAQ
        items={faqItems}
        eyebrow="Cut & Styling FAQ"
        heading="Cut and styling questions"
        subheading="Quick answers to the most common questions."
      />
      <Testimonials />
    </>
  )
}
