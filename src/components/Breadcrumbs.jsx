import { Link } from 'react-router-dom'

export default function Breadcrumbs({ crumbs, light = false }) {
  if (!crumbs || crumbs.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className={light ? 'text-white/60' : 'text-neutral-500'}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs tracking-[0.05em] font-sans">
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1
          return (
            <li key={crumb.href} className="flex items-center gap-1.5">
              {isLast ? (
                <span
                  aria-current="page"
                  className={light ? 'text-white' : 'text-neutral-900'}
                >
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link
                    to={crumb.href}
                    className={`transition-colors duration-200 ${
                      light ? 'hover:text-white' : 'hover:text-neutral-900'
                    }`}
                  >
                    {crumb.label}
                  </Link>
                  <span aria-hidden="true" className="opacity-40">
                    /
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
