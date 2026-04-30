#!/usr/bin/env node
// IndexNow ping — notifies Bing, Yandex, and other participating engines
// when content changes. Reads URLs from public/sitemap.xml.
//
// Runs automatically as a postbuild step ONLY when VERCEL_ENV=production.
// Run manually any time:    npm run indexnow

import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const KEY = 'c346403e8f2343e5b77581e0bef5b1fc'
const HOST = 'www.hsplace.com.au'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`

const __filename = fileURLToPath(import.meta.url)
const root = resolve(dirname(__filename), '..')

const isVercelProduction = process.env.VERCEL_ENV === 'production'
const isManualRun = process.argv.includes('--force')

// Only ping when:
//  - Vercel is doing a production build (VERCEL_ENV=production), or
//  - someone runs `npm run indexnow` (which passes --force)
// Skip everything else (local builds, Vercel previews, etc.)
if (!isVercelProduction && !isManualRun) {
  console.log(`[indexnow] skipping — not a Vercel production build (VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'}). Run \`npm run indexnow\` to ping manually.`)
  process.exit(0)
}

async function readSitemapUrls() {
  const xml = await readFile(resolve(root, 'public/sitemap.xml'), 'utf8')
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  return matches.map((m) => m[1].trim()).filter(Boolean)
}

async function ping(urlList) {
  const body = JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  })

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body,
  })

  return { status: res.status, text: await res.text().catch(() => '') }
}

try {
  const urls = await readSitemapUrls()
  if (urls.length === 0) {
    console.log('[indexnow] sitemap empty — nothing to ping')
    process.exit(0)
  }
  console.log(`[indexnow] pinging ${urls.length} URLs to api.indexnow.org`)
  const { status, text } = await ping(urls)
  console.log(`[indexnow] response ${status}${text ? ' — ' + text.slice(0, 200) : ''}`)
  // 200 = accepted, 202 = accepted async. Anything else is a soft warning.
  if (status >= 400) {
    console.warn(`[indexnow] non-success status ${status}; deploy continuing`)
  }
} catch (err) {
  // Never fail the build because of an external service.
  console.warn(`[indexnow] ping failed: ${err.message}`)
}
