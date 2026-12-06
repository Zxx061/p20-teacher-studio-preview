/* global self, caches, fetch, URL */
/* Production Static Preview Service Worker (HTTPS-only) */
const CACHE_NAME = 'teacher-studio-v51-cache'

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('teacher-studio-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  // Never intercept HTTP Range requests or P20A containers (Cache API rejects 206 Partial Content)
  if (req.headers.has('range')) return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  if (
    url.pathname.endsWith('.p20a') ||
    url.pathname.endsWith('.p20tb') ||
    url.pathname.endsWith('.lkwtb') ||
    url.pathname.startsWith('/api/textbooks/')
  ) return

  // HTML navigations: Network-First so fresh releases always take effect immediately
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.status === 200) {
            const copy = res.clone()
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {})
          }
          return res
        })
        .catch(() => caches.match(req))
    )
    return
  }

  // Immutable hashed assets, zero-copy media illustrations, and loose audio: Cache-First
  if (url.pathname.includes('/assets/') || url.pathname.includes('/audio/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached
          return fetch(req).then((res) => {
            if (res.ok && res.status === 200) cache.put(req, res.clone()).catch(() => {})
            return res
          })
        })
      )
    )
    return
  }

  // Compressed data micro-shards (.p20z / .p20s / .p20lp + lesson-plans-index.json): Stale-While-Revalidate
  if (
    url.pathname.includes('/data/') &&
    (url.pathname.endsWith('.p20z') ||
      url.pathname.endsWith('.p20s') ||
      url.pathname.endsWith('.p20lp') ||
      url.pathname.endsWith('/lesson-plans-index.json'))
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          const networkPromise = fetch(req)
            .then((res) => {
              if (res.ok && res.status === 200) cache.put(req, res.clone()).catch(() => {})
              return res
            })
            .catch(() => cached)
          return cached || networkPromise
        })
      )
    )
  }
})
