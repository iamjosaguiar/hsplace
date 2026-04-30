import { Helmet } from 'react-helmet-async'

const defaults = {
  siteName: "H's Place Hair Studio",
  siteUrl: 'https://www.hsplace.com.au',
  image: 'https://www.hsplace.com.au/logo.png',
}

export default function SEO({ title, description, path = '/', image, schema }) {
  const fullTitle = path === '/'
    ? title
    : `${title} | ${defaults.siteName}`
  const url = `${defaults.siteUrl}${path}`
  const ogImage = image || defaults.image

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={defaults.siteName} />
      <meta property="og:locale" content="en_AU" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {schema && (Array.isArray(schema) ? schema : [schema]).map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
  )
}
