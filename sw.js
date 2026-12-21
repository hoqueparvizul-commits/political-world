/* Political World service worker v64 — shell precache only.
   Notes/PSIR/MCQ chunks under data/ are runtime-cached cache-first on first
   fetch (offline reuse for visited papers); navigations network-first. */
const CACHE_NAME = 'political-world-original-papers-v64';
const ASSETS = ['./', './index.html', './study-desk-animation.js', './data/mcq/manifest.json', './manifest.json',
  './political-world-header-logo.webp', './favicon.ico',
  './pencil-round-16.png', './pencil-round-32.png', './pencil-round-48.png',
  './pencil-figure-192.png', './pencil-figure-512.png',
  './pencil-figure-apple.png', './pencil-figure-maskable.png'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME)
    .then((cache) => Promise.allSettled(ASSETS.map((a) => cache.add(a))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k.startsWith('political-world-') && k !== CACHE_NAME)
      .map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const isChunk = /\/data\/(notes|psir|mcq)\//.test(new URL(request.url).pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME).catch(() => null);
    if (isChunk && cache) {
      const hit = await cache.match(request).catch(() => null);
      if (hit) return hit;
    }
    try {
      const response = await fetch(request.mode === 'navigate'
        ? new Request(request, { cache: 'no-cache' }) : request);
      if (cache && response.ok && response.type === 'basic') {
        event.waitUntil(cache.put(request, response.clone()).catch(() => {}));
      }
      return response;
    } catch (_) {
      const cached = await cache?.match(request).catch(() => null);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const shell = await cache?.match('./index.html').catch(() => null);
        if (shell) return shell;
      }
      return new Response('This resource is not available offline.',
        { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
