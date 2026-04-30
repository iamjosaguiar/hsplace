import SEO from '../components/SEO'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import { localBusinessSchema, webSiteSchema, breadcrumbSchema, faqSchema } from '../schema'

const homeFaqs = [
  {
    q: "Where is H's Place Hair Studio located?",
    a: "We're at 41 McKenzie St, Melton VIC 3337, with free off-street parking right at the salon. We serve clients from Melton, Melton South, Melton West, Brookfield, Kurunjang, Bacchus Marsh, Caroline Springs and Hillside.",
  },
  {
    q: 'What are your opening hours?',
    a: 'Monday–Wednesday 9:00am–5:30pm, Thursday & Friday 9:00am–9:00pm (late nights), Saturday 9:00am–5:00pm. Closed Sundays.',
  },
  {
    q: 'Do you take walk-ins or do I need to book?',
    a: "We accept walk-ins when we have availability, but appointments are strongly recommended — especially Thursdays, Fridays and Saturdays. The fastest way to lock in a slot is online via our Kitomba booking link.",
  },
  {
    q: 'What makes H\'s Place different?',
    a: "We've been Melton's blonde and balayage specialists since 2004. Our team are Keune master colourists, every lift service is Olaplex protected, and we run honest consultations — we'll tell you when something needs to be staged across multiple sessions to protect your hair.",
  },
  {
    q: 'Do you accept Afterpay or Zip Pay?',
    a: 'Yes — Afterpay and Zip Pay are both accepted on all services and hair extensions. Bring your phone with the app installed.',
  },
  {
    q: "What's the best way to book?",
    a: 'Online booking via Kitomba is fastest (24/7, real-time availability). For consultations or extensions inquiries call (03) 9746 9001 or message us via the contact page.',
  },
]

export default function HomePage() {
  const crumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
  ])
  const faqs = faqSchema(homeFaqs)

  return (
    <>
      <SEO
        title="H's Place Hair Studio Melton | Blonde & Balayage Specialists Since 2004"
        description="H's Place Hair Studio — Melton's award-winning blonde and balayage specialists since 2004. Keune master colourists, precision cutting & hair extensions at 41 McKenzie St, Melton VIC 3337. Book online today."
        path="/"
        schema={[localBusinessSchema, webSiteSchema, crumbs, faqs]}
      />
      <Hero />
      <About />
      <Services />
      <Gallery preview />
      <Testimonials />
      <FAQ
        items={homeFaqs}
        eyebrow="Common questions"
        heading="What people ask before booking"
      />
      <Contact />
    </>
  )
}
