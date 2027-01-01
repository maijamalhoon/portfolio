/*
 * Keeps the site open on a weak connection.
 *
 * Mobile networks often drop a connection just as it opens, and the browser then shows an error page.
 * This asks again straight away, and if the network stays down it shows the last copy of the page.
 * A page from the network always comes first, so nothing is old while there is a connection.
 */
const PAGES = 'pages-1'
const FILES = 'files-1'
const KEEP = { [PAGES]: 30, [FILES]: 120 }
const SLOW_MS = 3500
const GIVE_UP_MS = 12000

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) if (!(name in KEEP)) await caches.delete(name)
      await self.clients.claim()
    })(),
  )
})

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Asks up to three times. A connection that hangs gets a second one beside it. */
function ask(request, options) {
  return new Promise((resolve, reject) => {
    let tries = 0
    let open = 0
    let done = false
    let lastError
    const attempt = () => {
      if (done || tries === 3) return
      tries += 1
      open += 1
      // Later tries go around the browser's store, where they would queue behind the one that hangs.
      fetch(request, tries > 1 ? { cache: 'no-store' } : options).then(
        (response) => {
          done = true
          resolve(response)
        },
        async (error) => {
          open -= 1
          lastError = error
          if (tries < 3) {
            await wait(tries * 300)
            attempt()
          } else if (!open) reject(lastError)
        },
      )
    }
    attempt()
    wait(SLOW_MS).then(attempt)
    wait(GIVE_UP_MS).then(() => {
      done = true
      reject(lastError || new Error('No answer'))
    })
  })
}

async function keep(name, key, response) {
  const cache = await caches.open(name)
  await cache.delete(key)
  await cache.put(key, response)
  const keys = await cache.keys()
  const extra = keys.slice(0, Math.max(0, keys.length - KEEP[name]))
  await Promise.all(extra.map((old) => cache.delete(old)))
}

function noConnection() {
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>No connection — Jamal Yaqoob</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:17px/1.5 system-ui,sans-serif;color:#121212;background:#f4f4f2}main{padding:24px;max-width:22rem}h1{font-size:30px;line-height:1.1;margin:0 0 8px}p{margin:0 0 20px;color:#51514b}a{display:block;padding:14px;border-radius:50px;text-align:center;font-weight:600;text-decoration:none;background:#121212;color:#fff}</style>
<main><h1>No internet connection</h1><p>Check your internet, then try again.</p><a href="">Try again</a></main>
<script>addEventListener('online',()=>location.reload())</script></html>`,
    {
      status: 503,
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
    },
  )
}

async function page(event) {
  const key = new URL(event.request.url).pathname
  try {
    // "no-cache" asks the server every time, never the browser's own older copy.
    const response = await ask(event.request, { cache: 'no-cache' })
    if (response.status >= 500) {
      return (await caches.match(key, { cacheName: PAGES })) || response
    }
    if (response.status === 200 && response.type === 'basic' && !response.redirected) {
      event.waitUntil(keep(PAGES, key, response.clone()))
    }
    return response
  } catch {
    return (await caches.match(key, { cacheName: PAGES })) || noConnection()
  }
}

/** These files never change: a new version always has a new name. */
async function file(event) {
  const stored = await caches.match(event.request, { cacheName: FILES })
  if (stored) return stored
  const response = await ask(event.request)
  if (response.status === 200) event.waitUntil(keep(FILES, event.request, response.clone()))
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/cdn-cgi/') || request.headers.has('range')) return
  if (request.mode === 'navigate') event.respondWith(page(event))
  else if (url.pathname.startsWith('/_next/static/')) event.respondWith(file(event))
  else event.respondWith(ask(request))
})
