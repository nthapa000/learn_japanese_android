// the app's files are already on the phone. A service worker would keep serving the old ones after an update
import { readdirSync, rmSync } from 'node:fs'

const d = new URL('web/app/dist/', import.meta.url)
for (const f of readdirSync(d)) if (/^(sw\.js|workbox-.+\.js)$/.test(f)) rmSync(new URL(f, d))
