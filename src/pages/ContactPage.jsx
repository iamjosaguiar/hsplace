import SEO from '../components/SEO'
import Contact from '../components/Contact'
import Breadcrumbs from '../components/Breadcrumbs'
import { contactPageSchema, breadcrumbSchema } from '../schema'

export default function ContactPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ]
  const breadcrumbs = breadcrumbSchema([
    { name: 'Home', url: 'https://www.hsplace.com.au/' },
    { name: 'Contact', url: 'https://www.hsplace.com.au/contact' },
  ])

  return (
    <>
      <SEO
        title="Contact H's Place Hair Studio — 41 McKenzie St, Melton VIC"
        description="Contact H's Place Hair Studio at 41 McKenzie St, Melton VIC 3337. Call (03) 9746 9001 or book online. Open Mon-Sat with late nights Thursday & Friday."
        path="/contact"
        schema={[contactPageSchema, breadcrumbs]}
      />
      <div className="hero-gradient pt-36 pb-20 relative">
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-6">
            <Breadcrumbs crumbs={crumbs} light />
          </div>
          <p className="font-sans text-white/40 text-xs tracking-[0.2em] uppercase mb-4">Get In Touch</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-3">
            Contact <span className="italic text-sage-300">Us</span>
          </h1>
          <div className="accent-line" />
        </div>
      </div>
      <Contact />
    </>
  )
}
