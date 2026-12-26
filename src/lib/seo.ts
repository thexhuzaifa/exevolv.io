// Small helpers that keep page titles and descriptions inside the lengths search
// engines show in full. scripts/check-site.mjs enforces the same limits on every build.

const SUFFIX = ' | exevolv.io'
const TITLE_MAX = 75
const DESCRIPTION_MAX = 160

/** Uses the site suffix when it fits, otherwise the title on its own. */
export function pageTitle(title: string): string | { absolute: string } {
  return title.length + SUFFIX.length <= TITLE_MAX ? title : { absolute: title.slice(0, TITLE_MAX) }
}

/** Cuts a description at the last full sentence (or word) that fits. */
export function shortDescription(text: string, max = DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '))
  if (sentenceEnd >= 80) return cut.slice(0, sentenceEnd + 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–-]+$/, '')}…`
}

/** "Name - short tagline", without repeating the name or trailing punctuation. */
export function productTitle(name: string, tagline: string): string {
  let short = tagline.startsWith(name) ? tagline.slice(name.length).replace(/^[\s–:-]+/, '') : tagline
  if (`${name} - ${short}`.length + SUFFIX.length > TITLE_MAX) short = short.split(/\s[–-]\s|:/)[0]
  return `${name} - ${short.replace(/[.!]+$/, '').trim()}`
}
