import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Services from '../components/Services'
import Testimonials from '../components/Testimonials'
import Breadcrumbs from '../components/Breadcrumbs'
import { breadcrumbSchema } from '../schema'

const servicesPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Hair Services — H's Place Hair Studio Melton",
  "description": "Professional hair services in Melton including cut & styling, hair colour, balayage, and hair extensions by Keune master colourists.",
  "url": "https://www.hsplace.com.au/services",
  "mainEntity": { "@id": "https://www.hsplace.com.au/#hairsalon" }
}

export default function ServicesPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: 'Services', url: 'https://www.hsplace.com.au/services' },
  ])

  return (
    <>
      <SEO
        title="Hair Salon Services Melton — Cut, Colour, Balayage & Extensions"
        description="Professional hair services at H's Place Melton. Cut & styling, hair colour by Keune master colourists, balayage specialists, and premium hair extensions. Book online today."
        path="/services"
        schema={[servicesPageSchema, breadcrumbs]}
      />
      <div className="hero-gradient pt-36 pb-20 relative">
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-6">
            <Breadcrumbs crumbs={crumbs} light />
          </div>
          <p className="font-sans text-white/40 text-xs tracking-[0.2em] uppercase mb-4">What We Offer</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-3">
            Our <span className="italic text-sage-300">Services</span>
          </h1>
          <div className="accent-line" />
          <p className="font-sans text-white/40 max-w-md mx-auto mt-4 text-sm">
            From precision cuts to stunning colour transformations, our team delivers exceptional results every time.
          </p>
        </div>
      </div>
      <Services />

      {/* Deep links to dedicated service pages */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10 reveal">
            <p className="font-sans text-sage-600 text-xs tracking-[0.2em] uppercase mb-3">Explore in detail</p>
            <h2 className="font-display text-3xl md:text-4xl text-neutral-900">
              Service guides
            </h2>
            <div className="accent-line" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <Link
              to="/services/hair-extensions"
              className="bg-neutral-50 hover:bg-neutral-100 transition-colors p-6 rounded-sm text-center"
            >
              <p className="font-display text-xl text-neutral-900">Hair Extensions</p>
              <p className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600 mt-2">Read more →</p>
            </Link>
            <Link
              to="/services/hair-colour"
              className="bg-neutral-50 hover:bg-neutral-100 transition-colors p-6 rounded-sm text-center"
            >
              <p className="font-display text-xl text-neutral-900">Hair Colour</p>
              <p className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600 mt-2">Read more →</p>
            </Link>
            <Link
              to="/services/cut-styling"
              className="bg-neutral-50 hover:bg-neutral-100 transition-colors p-6 rounded-sm text-center"
            >
              <p className="font-display text-xl text-neutral-900">Cut & Styling</p>
              <p className="font-sans text-xs tracking-[0.12em] uppercase text-sage-600 mt-2">Read more →</p>
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  )
}
