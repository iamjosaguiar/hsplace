import Breadcrumbs from './Breadcrumbs'

export default function ServicePageLayout({
  eyebrow,
  title,
  italicWord,
  intro,
  crumbs,
  children,
}) {
  return (
    <>
      <div className="hero-gradient pt-36 pb-20 relative">
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="mb-6">
            <Breadcrumbs crumbs={crumbs} light />
          </div>
          <p className="font-sans text-white/40 text-xs tracking-[0.2em] uppercase mb-4">
            {eyebrow}
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-white mb-3 leading-tight">
            {title.split(italicWord || '').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className="italic text-sage-300">{italicWord}</span>
                )}
              </span>
            ))}
          </h1>
          <div className="accent-line-left" />
          {intro && (
            <p className="font-sans text-white/60 max-w-2xl mt-6 text-base leading-relaxed">
              {intro}
            </p>
          )}
        </div>
      </div>
      {children}
    </>
  )
}
