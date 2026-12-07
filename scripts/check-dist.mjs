// Build-time checks for dist HTML.
// Fails when a title repeats the studio name, repeats a long phrase,
// or runs past the length cap. Also checks home-only review schema,
// and rejects em dashes and en dashes in built HTML, sitemap.xml, llms.txt and robots.txt.

import { execFileSync } from 'node:child_process'
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const BRAND = "H's Place Hair Studio"
const MAX_TITLE_LENGTH = 120
const DIST = path.resolve('dist')
const OLD_SCHEMA_REV = 'b02faf97'

const failures = []

function fail(message) {
  failures.push(message)
}

function decodeHtml(value) {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)))
}

function countBrand(title) {
  let count = 0
  let from = 0
  while (from <= title.length) {
    const at = title.indexOf(BRAND, from)
    if (at === -1) return count
    count += 1
    from = at + BRAND.length
  }
  return count
}

function repeatedLongPhrase(title) {
  const min = BRAND.length
  const max = Math.min(80, Math.floor(title.length / 2))
  for (let size = max; size >= min; size -= 1) {
    for (let i = 0; i + size <= title.length; i += 1) {
      const chunk = title.slice(i, i + size)
      if (title.indexOf(chunk, i + size) !== -1) return chunk
    }
  }
  return null
}

async function htmlFiles(dir) {
  const found = []
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      found.push(...await htmlFiles(full))
    } else if (entry.name.endsWith('.html')) {
      found.push(full)
    }
  }
  return found
}

function attr(html, pattern) {
  const match = html.match(pattern)
  return match ? decodeHtml(match[1]).trim() : null
}

const DASH_CHARS = /[\u2014\u2013]/
const DASH_ENTITIES = /&mdash;|&ndash;/i

function checkDashes(rel, text) {
  const decoded = decodeHtml(text)
  if (DASH_CHARS.test(text) || DASH_CHARS.test(decoded) || DASH_ENTITIES.test(text)) {
    fail(`${rel}: contains an em dash or en dash`)
  }
}

function checkTitle(rel, html) {
  const titles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)].map((match) =>
    decodeHtml(match[1]).replace(/\s+/g, ' ').trim(),
  )
  if (titles.length !== 1) {
    fail(`${rel}: expected one title, found ${titles.length}`)
    return
  }
  const title = titles[0]
  const og = attr(html, /<meta property="og:title" content="([^"]*)"/i)
  const twitter = attr(html, /<meta name="twitter:title" content="([^"]*)"/i)
  const copies = countBrand(title)
  if (copies !== 1) {
    fail(`${rel}: title repeats the brand ${copies} times: ${title}`)
  }
  const repeated = repeatedLongPhrase(title)
  if (repeated) {
    fail(`${rel}: title repeats a long phrase (${repeated.length} chars): ${title}`)
  }
  if (title.length > MAX_TITLE_LENGTH) {
    fail(`${rel}: title length ${title.length} exceeds ${MAX_TITLE_LENGTH}: ${title}`)
  }
  if (og !== title) {
    fail(`${rel}: og:title does not match title`)
  }
  if (twitter !== title) {
    fail(`${rel}: twitter:title does not match title`)
  }
}

function collectNodes(value, out) {
  if (!value || typeof value !== 'object') return
  out.push(value)
  if (Array.isArray(value)) {
    for (const item of value) collectNodes(item, out)
    return
  }
  for (const child of Object.values(value)) collectNodes(child, out)
}

function jsonLdBlocks(html) {
  const blocks = []
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi
  for (const match of html.matchAll(re)) {
    try {
      blocks.push(JSON.parse(match[1]))
    } catch (error) {
      blocks.push({ __parseError: error.message, __raw: match[1] })
    }
  }
  return blocks
}

async function expectedHomeBusiness() {
  let source
  try {
    source = execFileSync('git', ['show', `${OLD_SCHEMA_REV}:src/schema.js`], {
      encoding: 'utf8',
    })
  } catch (error) {
    console.error(
      `Could not read ${OLD_SCHEMA_REV}:src/schema.js. The homepage review check compares against that commit.`,
    )
    console.error(error.message)
    process.exit(1)
  }
  const dir = await mkdtemp(path.join(tmpdir(), 'hsplace-schema-'))
  const file = path.join(dir, 'old-schema.mjs')
  await writeFile(file, source)
  try {
    const mod = await import(pathToFileURL(file).href)
    return mod.localBusinessSchema
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

function sameJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b)
}

function checkSchema(rel, html, expected) {
  const blocks = jsonLdBlocks(html)
  if (blocks.length === 0) {
    fail(`${rel}: missing JSON-LD`)
    return
  }
  const nodes = []
  for (const block of blocks) {
    if (block.__parseError) {
      fail(`${rel}: JSON-LD did not parse: ${block.__parseError}`)
      continue
    }
    collectNodes(block, nodes)
  }
  const home = rel === 'index.html'
  const ratings = nodes.filter((node) => node['@type'] === 'AggregateRating' || node.aggregateRating)
  const reviews = nodes.filter((node) => node['@type'] === 'Review' || Array.isArray(node.review))
  const salons = nodes.filter((node) => node['@type'] === 'HairSalon')
  if (salons.length !== 1) {
    fail(`${rel}: expected one HairSalon block, found ${salons.length}`)
  }
  if (home) {
    const salon = salons[0]
    if (!salon) return
    if (!sameJson(salon.aggregateRating, expected.aggregateRating)) {
      fail(`${rel}: aggregateRating does not match the old homepage schema`)
    }
    if (!sameJson(salon.review, expected.review)) {
      fail(`${rel}: review entries do not match the old homepage schema`)
    }
    return
  }
  if (ratings.length || reviews.length) {
    fail(`${rel}: Review or aggregateRating schema is only allowed on the home page`)
  }
}

const files = await htmlFiles(DIST).catch((error) => {
  console.error(`Cannot read ${DIST}: ${error.message}`)
  console.error('Build the site before running this check.')
  process.exit(1)
})

if (files.length === 0) {
  console.error(`No HTML files in ${DIST}.`)
  process.exit(1)
}

const expected = await expectedHomeBusiness()
let sawHome = false

for (const file of files.sort()) {
  const rel = path.relative(DIST, file)
  const html = await readFile(file, 'utf8')
  if (rel === 'index.html') sawHome = true
  checkTitle(rel, html)
  checkSchema(rel, html, expected)
  checkDashes(rel, html)
}

for (const name of ['llms.txt', 'robots.txt', 'sitemap.xml']) {
  const full = path.join(DIST, name)
  let text
  try {
    text = await readFile(full, 'utf8')
  } catch (error) {
    fail(`${name}: missing from dist (${error.message})`)
    continue
  }
  checkDashes(name, text)
}

if (!sawHome) fail('dist/index.html is missing')

if (failures.length) {
  console.error(`Dist check failed (${failures.length}):`)
  for (const message of failures) console.error(`- ${message}`)
  process.exit(1)
}

console.log(`Dist check passed (${files.length} HTML files).`)
