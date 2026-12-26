// Runs after every `next build` (see the build script in package.json).
// It reads every pre-rendered page and stops the deploy if a page would ship with
// a broken internal link, a missing or duplicate title or description, the wrong
// canonical address, an image without alt text, a duplicate id, more or fewer than
// one h1, or structured data that is not valid JSON. Warnings are printed but do
// not stop the build.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative, extname } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const root = new URL('..', import.meta.url).pathname
const appDir = join(root, '.next/server/app')
const publicDir = join(root, 'public')
const SITE = 'https://exevolv.io'

if (!existsSync(appDir)) {
  console.error('check-site: .next/server/app not found. Run `next build` first.')
  process.exit(1)
}

const errors = []
const warnings = []
const fail = (page, msg) => errors.push(`${page}: ${msg}`)
const warn = (page, msg) => warnings.push(`${page}: ${msg}`)

const walk = (d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]
  )

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;|&#38;/g, '&')

// Map every pre-rendered HTML file to the address it is served at.
const pageFiles = walk(appDir).filter((f) => f.endsWith('.html'))
const pageUrl = (file) => {
  let rel = relative(appDir, file).replace(/\.html$/, '')
  if (rel === 'index') return '/'
  if (rel.endsWith('/index')) rel = rel.slice(0, -'/index'.length)
  return `/${rel}`
}
const pages = new Map()
for (const file of pageFiles) {
  const url = pageUrl(file)
  if (url === '/_not-found' || url.startsWith('/_')) continue
  pages.set(url, file)
}

// Addresses that answer without a pre-rendered HTML file.
const specialRoutes = [/^\/robots\.txt$/, /^\/sitemap\.xml$/, /^\/manifest\.(json|webmanifest)$/, /^\/(opengraph|twitter)-image/, /^\/(apple-)?icon/]

// Redirects from next.config.js count as working links (they lead somewhere real).
const nextConfig = require(join(root, 'next.config.js'))
const redirectRules = typeof nextConfig.redirects === 'function' ? await nextConfig.redirects() : []
const redirectPatterns = redirectRules.map((r) => {
  const pattern = r.source
    .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\/:[\w]+\*/g, '(?:/.*)?')
    .replace(/:[\w]+/g, '[^/]+')
  return new RegExp(`^${pattern}/?$`)
})

const linkWorks = (path) => {
  const clean = path.length > 1 ? path.replace(/\/$/, '') : path
  if (pages.has(clean)) return true
  if (specialRoutes.some((re) => re.test(clean))) return true
  if (redirectPatterns.some((re) => re.test(clean))) return true
  const asFile = join(publicDir, decodeURIComponent(clean))
  return extname(clean) !== '' && existsSync(asFile)
}

const titles = new Map()
const descriptions = new Map()
let checkedLinks = 0

for (const [url, file] of pages) {
  const html = readFileSync(file, 'utf8')
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html)

  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0
  if (h1 !== 1) fail(url, `${h1} h1 headings (needs exactly 1)`)

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '')
  if (title.length < 10 || title.length > 75) fail(url, `title is ${title.length} characters: "${title}"`)

  if (!noindex) {
    if (description.length < 60 || description.length > 170) fail(url, `description is ${description.length} characters`)
    if (titles.has(title)) fail(url, `same title as ${titles.get(title)}`)
    if (descriptions.has(description)) fail(url, `same description as ${descriptions.get(description)}`)
    titles.set(title, url)
    descriptions.set(description, url)
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
    const expected = `${SITE}${url === '/' ? '' : url}`
    if (!canonical) fail(url, 'no canonical link')
    else if (canonical.replace(/\/$/, '') !== expected.replace(/\/$/, '')) fail(url, `canonical is ${canonical}, expected ${expected}`)
  }

  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt=/.test(tag)) fail(url, `image without alt: ${tag.slice(0, 100)}`)
    if (!/\swidth=/.test(tag) || !/\sheight=/.test(tag)) warn(url, `image without width and height: ${tag.slice(0, 100)}`)
  }

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) fail(url, `duplicate id "${id}"`)

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    try {
      JSON.parse(json)
    } catch {
      fail(url, 'structured data is not valid JSON')
    }
  }

  for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(tag)) warn(url, `new-tab link without rel="noopener": ${tag.slice(0, 100)}`)
  }

  for (const [, raw] of html.matchAll(/<(?:a|link|img|source)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
    const href = decode(raw)
    if (href.startsWith('#')) {
      if (href.length > 1 && !ids.includes(href.slice(1))) fail(url, `link to missing section ${href}`)
      continue
    }
    if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/_next/')) continue
    const path = href.split('#')[0].split('?')[0] || url
    checkedLinks++
    if (!linkWorks(path)) fail(url, `broken link ${path}`)
  }
}

for (const w of warnings.slice(0, 40)) console.warn(`warning  ${w}`)
if (warnings.length > 40) console.warn(`warning  ...and ${warnings.length - 40} more`)

if (errors.length) {
  for (const e of errors) console.error(`error    ${e}`)
  console.error(`\ncheck-site: ${errors.length} problem(s) in ${pages.size} pages. Fix them before this deploys.`)
  process.exit(1)
}
console.log(`check-site: ${pages.size} pages and ${checkedLinks} internal links checked, no problems (${warnings.length} warnings).`)
