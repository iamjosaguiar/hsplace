import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | H's Place Hair Studio Melton</title>
        <meta name="description" content="The page you are looking for cannot be found. Visit H's Place Hair Studio Melton — Melton's award-winning hair salon since 2004." />
        <meta name="robots" content="noindex, follow" />
        <meta name="prerender-status-code" content="404" />
      </Helmet>

      <section className="min-h-screen bg-neutral-900 text-white flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl text-center">
          <p className="font-sans text-white/40 text-xs tracking-[0.2em] uppercase mb-4">
            404 · Page Not Found
          </p>
          <h1 className="font-display text-5xl md:text-7xl mb-4 leading-tight">
            Looks like this page <span className="italic text-sage-300">doesn't exist</span>
          </h1>
          <div className="accent-line" />
          <p className="font-sans text-white/55 leading-relaxed mt-6 mb-10 max-w-lg mx-auto">
            The page you're looking for may have moved, been renamed, or is no longer available. Let's get you back on track.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="bg-white text-neutral-900 hover:bg-white/90 font-sans font-medium text-xs tracking-[0.12em] uppercase px-7 py-3.5 rounded-sm transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/services"
              className="border border-white/20 hover:border-white/50 text-white/85 hover:text-white font-sans font-medium text-xs tracking-[0.12em] uppercase px-7 py-3.5 rounded-sm transition-colors"
            >
              View Services
            </Link>
            <a
              href="https://www.fresha.com/a/hs-place-hair-studio-melbourne-41-mckenzie-street-t25aszmx/booking?menu=true"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:border-white/50 text-white/85 hover:text-white font-sans font-medium text-xs tracking-[0.12em] uppercase px-7 py-3.5 rounded-sm transition-colors"
            >
              Book Online
            </a>
          </div>

          <p className="font-sans text-white/35 text-xs mt-12">
            41 McKenzie St, Melton VIC 3337 ·{' '}
            <a href="tel:0397469001" className="hover:text-white transition-colors border-b border-white/20">
              (03) 9746 9001
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
