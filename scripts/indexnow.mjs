#!/usr/bin/env node
// Pings IndexNow with every URL in public/sitemap.xml.
// Called from .github/workflows/deploy.yml after a Workers deploy.
// The site build does not run this script.
// The key is the published file at public/<key>.txt.

import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const KEY = 'c346403e8f2343e5b77581e0bef5b1fc'
const HOST = 'www.hsplace.com.au'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const xml = await readFile(resolve(root, 'public/sitemap.xml'), 'utf8')
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean)

if (urlList.length === 0) {
  console.log('[indexnow] sitemap empty, nothing to ping')
  process.exit(0)
}

console.log(`[indexnow] pinging ${urlList.length} URLs`)

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  })
  const text = await res.text().catch(() => '')
  console.log(`[indexnow] response ${res.status}${text ? ' ' + text.slice(0, 200) : ''}`)
  if (res.status >= 400) {
    console.warn(`[indexnow] non-success status ${res.status}`)
    process.exitCode = 1
  }
} catch (err) {
  console.warn(`[indexnow] ping failed: ${err.message}`)
  process.exitCode = 1
}
