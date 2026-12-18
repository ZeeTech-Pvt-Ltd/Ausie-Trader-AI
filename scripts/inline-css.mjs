// Inlines the built stylesheet into every prerendered HTML file.
//
// Next links a hashed external stylesheet, which is render-blocking: the
// browser has to download the HTML, discover the link and fetch the CSS before
// it can paint. The stylesheet is small enough to inline into the <head>,
// which removes the CSS request and the HTML -> CSS chain from the critical
// path. The CSS asset stays in out/_next/static so client-side transitions
// still work. Run after `next build`.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'out')

const htmlFiles = []
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry)
    const st = statSync(full)
    if (st.isDirectory()) {
      if (entry === '_next' || entry === 'images') continue
      walk(full)
    } else if (entry.endsWith('.html')) {
      htmlFiles.push(full)
    }
  }
}
walk(OUT)

// A stylesheet in /_next/static/chunks can reference fonts as ../media/...,
// which works while the CSS lives in that directory but resolves to /media/...
// once the CSS is inlined into a root-level HTML file. Resolve every relative
// url() against the stylesheet's own public path before inlining it.
const resolveCssUrls = (css, cssHref) => {
  const baseDir = path.posix.dirname(cssHref)
  return css.replace(/url\((['"]?)([^'")]+)\1\)/g, (match, quote, raw) => {
    const url = raw.trim()
    if (/^(?:data:|https?:|\/\/|\/|#)/i.test(url)) return match
    const [pathname, suffix = ''] = url.split(/(?=[?#])/)
    const resolved = path.posix.resolve(baseDir, pathname)
    return `url(${quote}${resolved}${suffix}${quote})`
  })
}

let inlined = 0
for (const file of htmlFiles) {
  let html = readFileSync(file, 'utf8')
  const linkRe = /<link rel="stylesheet" href="(\/_next\/static\/[^"]+\.css)"[^>]*\/?>/g
  let match
  while ((match = linkRe.exec(html))) {
    const href = match[1]
    const cssPath = path.join(OUT, href.replace(/^\//, ''))
    const css = resolveCssUrls(readFileSync(cssPath, 'utf8'), href).replace(/<\/style/gi, '<\\/style')
    html = html.replace(match[0], `<style data-precedence="next">${css}</style>`)
    inlined++
  }
  writeFileSync(file, html)
}

console.log(`[inline-css] inlined ${inlined} stylesheet link(s) across ${htmlFiles.length} HTML file(s)`)
