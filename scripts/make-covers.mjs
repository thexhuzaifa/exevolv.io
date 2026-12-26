// Writes one original cover image per article to public/blog/covers/<slug>.svg.
// Runs before every build (see package.json), so a new article gets its cover
// automatically. Reads slug, title and category from src/lib/blog.ts.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const source = readFileSync(join(root, 'src/lib/blog.ts'), 'utf8')
const outDir = join(root, 'public/blog/covers')
mkdirSync(outDir, { recursive: true })

// Each category has its own colour pair (background tint, strong colour) and a simple motif.
const themes = {
  'Privacy & Security': { bg: '#EAF1FD', ink: '#1E3A8A', strong: '#2563EB', motif: 'shield' },
  'Browser Extensions': { bg: '#F1ECFD', ink: '#3B1F7A', strong: '#7C3AED', motif: 'puzzle' },
  'How-To Guides': { bg: '#FDF4E3', ink: '#78350F', strong: '#D97706', motif: 'steps' },
  'Android & PDF': { bg: '#FDECEF', ink: '#7F1D2D', strong: '#E11D48', motif: 'page' },
  'Study Smarter': { bg: '#E6F6EE', ink: '#14532D', strong: '#16A34A', motif: 'cards' },
  'Developer Notes': { bg: '#EEF0F3', ink: '#1F2937', strong: '#475569', motif: 'code' },
}
const fallback = { bg: '#EEF7EF', ink: '#0F4720', strong: '#1B7433', motif: 'steps' }

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function wrap(text, maxChars) {
  const words = text.split(/\s+/)
  const lines = []
  let line = ''
  for (const word of words) {
    if ((line + ' ' + word).trim().length > maxChars && line) {
      lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  if (line) lines.push(line)
  return lines
}

function motif(kind, c) {
  const x = 860
  switch (kind) {
    case 'shield':
      return `<path d="M${x + 150} 150 L${x + 270} 195 V300 C${x + 270} 385 ${x + 215} 440 ${x + 150} 470 C${x + 85} 440 ${x + 30} 385 ${x + 30} 300 V195 Z" fill="${c.strong}" opacity="0.9"/>
  <path d="M${x + 100} 305 L${x + 140} 345 L${x + 210} 265" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`
    case 'puzzle':
      return `<rect x="${x + 40}" y="170" width="120" height="120" rx="18" fill="${c.strong}"/>
  <rect x="${x + 170}" y="170" width="120" height="120" rx="18" fill="${c.strong}" opacity="0.55"/>
  <rect x="${x + 40}" y="300" width="120" height="120" rx="18" fill="${c.strong}" opacity="0.55"/>
  <rect x="${x + 170}" y="300" width="120" height="120" rx="18" fill="${c.strong}" opacity="0.85"/>
  <circle cx="${x + 165}" cy="230" r="24" fill="${c.bg}"/><circle cx="${x + 230}" cy="295" r="24" fill="${c.bg}"/>`
    case 'page':
      return `<path d="M${x + 60} 140 H${x + 220} L${x + 290} 210 V470 H${x + 60} Z" fill="#fff" stroke="${c.strong}" stroke-width="10" stroke-linejoin="round"/>
  <path d="M${x + 220} 140 V210 H${x + 290}" fill="none" stroke="${c.strong}" stroke-width="10" stroke-linejoin="round"/>
  <rect x="${x + 100}" y="250" width="150" height="16" rx="8" fill="${c.strong}" opacity="0.7"/>
  <rect x="${x + 100}" y="295" width="150" height="16" rx="8" fill="${c.strong}" opacity="0.45"/>
  <rect x="${x + 100}" y="340" width="110" height="16" rx="8" fill="${c.strong}" opacity="0.45"/>`
    case 'cards':
      return `<rect x="${x + 70}" y="200" width="220" height="150" rx="18" fill="${c.strong}" opacity="0.35" transform="rotate(-8 ${x + 180} 275)"/>
  <rect x="${x + 50}" y="230" width="220" height="150" rx="18" fill="${c.strong}" opacity="0.6" transform="rotate(4 ${x + 160} 305)"/>
  <rect x="${x + 40}" y="270" width="220" height="150" rx="18" fill="#fff" stroke="${c.strong}" stroke-width="8"/>
  <text x="${x + 150}" y="365" text-anchor="middle" font-family="system-ui, Arial, sans-serif" font-size="64" font-weight="700" fill="${c.strong}">?</text>`
    case 'code':
      return `<rect x="${x + 30}" y="170" width="270" height="270" rx="24" fill="${c.ink}"/>
  <path d="M${x + 120} 250 L${x + 80} 305 L${x + 120} 360" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${x + 210} 250 L${x + 250} 305 L${x + 210} 360" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${x + 180} 240 L${x + 150} 370" stroke="#9CA3AF" stroke-width="14" stroke-linecap="round"/>`
    default:
      return `<circle cx="${x + 100}" cy="220" r="34" fill="${c.strong}"/><circle cx="${x + 100}" cy="320" r="34" fill="${c.strong}" opacity="0.7"/><circle cx="${x + 100}" cy="420" r="34" fill="${c.strong}" opacity="0.45"/>
  <rect x="${x + 155}" y="208" width="140" height="24" rx="12" fill="${c.ink}" opacity="0.8"/><rect x="${x + 155}" y="308" width="120" height="24" rx="12" fill="${c.ink}" opacity="0.55"/><rect x="${x + 155}" y="408" width="100" height="24" rx="12" fill="${c.ink}" opacity="0.35"/>`
  }
}

function cover({ title, category }) {
  const c = themes[category] ?? fallback
  let lines = wrap(title, 22)
  let size = 58
  if (lines.length > 3) {
    lines = wrap(title, 27)
    size = 48
  }
  if (lines.length > 4) {
    lines = wrap(title, 32)
    size = 40
  }
  const lineHeight = Math.round(size * 1.18)
  const startY = 315 - ((lines.length - 1) * lineHeight) / 2
  const titleText = lines
    .map((l, i) => `<text x="80" y="${Math.round(startY + i * lineHeight)}" font-family="Poppins, system-ui, Arial, sans-serif" font-size="${size}" font-weight="700" fill="${c.ink}">${escape(l)}</text>`)
    .join('\n  ')
  const pillWidth = Math.round(category.length * 12.5 + 48)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-labelledby="t">
  <title id="t">${escape(title)}</title>
  <rect width="1200" height="630" fill="${c.bg}"/>
  <circle cx="1060" cy="90" r="220" fill="${c.strong}" opacity="0.08"/>
  <circle cx="1020" cy="560" r="150" fill="${c.strong}" opacity="0.06"/>
  <rect x="80" y="80" width="${pillWidth}" height="46" rx="23" fill="#fff"/>
  <text x="104" y="111" font-family="system-ui, Arial, sans-serif" font-size="22" font-weight="600" fill="${c.ink}">${escape(category)}</text>
  ${titleText}
  <text x="80" y="550" font-family="system-ui, Arial, sans-serif" font-size="26" font-weight="700" fill="${c.ink}" opacity="0.75">exevolv.io</text>
  ${motif(c.motif, c)}
</svg>
`
}

// Pull { slug, title, category } out of each entry in blogPosts.
const entries = [...source.matchAll(/slug:\s*'([^']+)',\s*\n\s*title:\s*(['"])(.*?)\2,[\s\S]*?category:\s*'([^']+)'/g)].map(
  (m) => ({ slug: m[1], title: m[3].replace(/\\'/g, "'"), category: m[4] })
)

for (const entry of entries) writeFileSync(join(outDir, `${entry.slug}.svg`), cover(entry))
console.log(`make-covers: wrote ${entries.length} covers to public/blog/covers`)
