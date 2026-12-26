// the app's files are already on the phone. A service worker would keep serving the old ones after an update
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const d = new URL('web/app/dist/', import.meta.url)
for (const f of readdirSync(d)) if (/^(sw\.js|workbox-.+\.js)$/.test(f)) rmSync(new URL(f, d))

// the app's own server knows a page by its full file name only, so the links between the plain pages say it
const pages = readdirSync(d).filter((f) => f.endsWith('.html') && f !== 'index.html')
const names = pages.map((f) => f.slice(0, -5))
for (const f of pages) {
  const u = new URL(f, d)
  const html = readFileSync(u, 'utf8')
  writeFileSync(u, html.replace(/href="\/([\w-]+)"/g, (m, n) => (names.includes(n) ? `href="/${n}.html"` : m)))
}
