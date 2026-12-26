// what must be true of the files that go into the APK
import assert from 'node:assert'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const d = new URL('android/app/src/main/assets/public/', import.meta.url)
const has = (p) => existsSync(new URL(p, d))
assert(has('index.html'), 'no start page')
assert(!has('sw.js'), 'a service worker is shipped')
assert(has('c/index.json'), 'no lessons')
assert(readdirSync(new URL('a/ja/', d)).length > 1000, 'sound is missing')
const html = readFileSync(new URL('index.html', d), 'utf8')
for (const [, p] of html.matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g)) assert(has(p), `missing ${p}`)
console.log('app files are complete')
