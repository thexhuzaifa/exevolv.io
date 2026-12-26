// Small, dependency-free Markdown renderer for the articles in src/content/blog.
// Supports: ## / ### headings, paragraphs, - and 1. lists, > quotes, tables,
// fenced code blocks, inline code, **bold**, *italic*, [links](/path) and ---.

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function inline(text: string): string {
  let out = escapeHtml(text)
  // inline code first so its content is not formatted
  const codes: string[] = []
  out = out.replace(/`([^`]+)`/g, (_, code) => {
    codes.push(code)
    return `\u0000${codes.length - 1}\u0000`
  })
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>')
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const isInternal = href.startsWith('/') || href.startsWith('#')
    return isInternal
      ? `<a href="${href}">${label}</a>`
      : `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
  })
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[Number(i)]}</code>`)
  return out
}

export function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').trim().split('\n')
  const html: string[] = []
  let i = 0

  const isBlockStart = (line: string) =>
    /^(#{2,4} |- |\d+\. |> |\||```|---$|!\[)/.test(line)

  while (i < lines.length) {
    const line = lines[i]

    if (!line.trim()) {
      i++
      continue
    }

    if (line.startsWith('```')) {
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        code.push(lines[i])
        i++
      }
      i++
      html.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`)
      continue
    }

    const heading = line.match(/^(#{2,4}) (.+)$/)
    if (heading) {
      const level = heading[1].length
      const text = heading[2].trim()
      html.push(`<h${level} id="${slugifyHeading(text)}">${inline(text)}</h${level}>`)
      i++
      continue
    }

    // A figure on its own line: ![alt text](/blog/slug/diagram.svg "Caption")
    const figure = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/)
    if (figure) {
      const [, alt, src, caption] = figure
      const safeSrc = src.startsWith('/') || src.startsWith('https://') ? src : ''
      if (safeSrc) {
        html.push(
          `<figure><img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(alt).replace(/"/g, '&quot;')}" width="1200" height="675" loading="lazy" decoding="async" />` +
            (caption ? `<figcaption>${inline(caption)}</figcaption>` : '') +
            `</figure>`
        )
      }
      i++
      continue
    }

    if (line.trim() === '---') {
      html.push('<hr />')
      i++
      continue
    }

    if (line.startsWith('> ')) {
      const quote: string[] = []
      while (i < lines.length && lines[i].startsWith('> ')) {
        quote.push(lines[i].slice(2))
        i++
      }
      html.push(`<blockquote><p>${inline(quote.join(' '))}</p></blockquote>`)
      continue
    }

    if (line.startsWith('|')) {
      const rows: string[] = []
      while (i < lines.length && lines[i].startsWith('|')) {
        rows.push(lines[i])
        i++
      }
      const cells = (row: string) =>
        row.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
      const [head, , ...body] = rows
      const thead = `<thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>`
      const tbody = `<tbody>${body
        .map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`
      html.push(`<table>${thead}${tbody}</table>`)
      continue
    }

    if (/^- /.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^- /.test(lines[i])) {
        items.push(`<li>${inline(lines[i].slice(2))}</li>`)
        i++
      }
      html.push(`<ul>${items.join('')}</ul>`)
      continue
    }

    if (/^\d+\. /.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(`<li>${inline(lines[i].replace(/^\d+\. /, ''))}</li>`)
        i++
      }
      html.push(`<ol>${items.join('')}</ol>`)
      continue
    }

    const para: string[] = []
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      para.push(lines[i].trim())
      i++
    }
    html.push(`<p>${inline(para.join(' '))}</p>`)
  }

  return html.join('\n')
}

export function extractHeadings(markdown: string): { text: string; id: string; level: number }[] {
  return markdown
    .split('\n')
    .map((line) => line.match(/^(#{2,3}) (.+)$/))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map((m) => {
      const text = m[2].trim().replace(/\*\*/g, '').replace(/`/g, '')
      return { text, id: slugifyHeading(m[2].trim()), level: m[1].length }
    })
}

export function countWords(markdown: string): number {
  return markdown.split(/\s+/).filter(Boolean).length
}
