/* global self, caches, fetch, URL */
/* Production Static Preview Service Worker (HTTPS-only) */
const CACHE_NAME = 'teacher-studio-v5-cache'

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
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  // HTML navigations: Network-First so fresh releases always take effect immediately
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone()
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {})
          }
          return res
        })
        .catch(() => caches.match(req))
    )
    return
  }

  // Immutable hashed assets, zero-copy media illustrations, and audio: Cache-First
  if (url.pathname.includes('/assets/') || url.pathname.includes('/audio/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached
          return fetch(req).then((res) => {
            if (res.ok) cache.put(req, res.clone()).catch(() => {})
            return res
          })
        })
      )
    )
    return
  }

  // Compressed data micro-shards (.p20z): Stale-While-Revalidate
  if (url.pathname.includes('/data/') && url.pathname.endsWith('.p20z')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          const networkPromise = fetch(req)
            .then((res) => {
              if (res.ok) cache.put(req, res.clone()).catch(() => {})
              return res
            })
            .catch(() => cached)
          return cached || networkPromise
        })
      )
    )
  }
})
