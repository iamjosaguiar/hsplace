// @ts-check
import { defineConfig } from 'astro/config'

// Static HTML. URLs have no trailing slash. `file` writes about.html, which
// Workers Static Assets serves at /about.
export default defineConfig({
  site: 'https://www.hsplace.com.au',
  trailingSlash: 'never',
  build: { format: 'file' },
})
