/* MCQ chunks under data/mcq/ are runtime-cached on first fetch (offline reuse); manifest precached. */
const CACHE_NAME = 'political-world-original-papers-v56';
const ASSETS = ['./', './political-world-header-logo.webp', './political-world-logo-motion.mp4', './political-world-logo-motion.webp', './index.html', './data/mcq/manifest.json', './manifest.json', './pencil-round-16.png', './pencil-round-32.png', './pencil-round-48.png', './favicon.ico', './pencil-figure-192.png', './pencil-figure-512.png', './pencil-figure-apple.png', './pencil-figure-maskable.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.allSettled(ASSETS.map((a) => cache.add(a)))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('political-world-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME).catch(()=>null);
    try {
      const response=await fetch(request.mode==='navigate' ? new Request(request,{cache:'no-cache'}) : request);
      if(cache && response.ok && response.type==='basic') {
        event.waitUntil(cache.put(request,response.clone()).catch(()=>{}));
      }
      return response;
    } catch(_) {
      const cached=await cache?.match(request).catch(()=>null);
      if(cached)return cached;
      if(request.mode==='navigate') {
        const shell=await cache?.match('./index.html').catch(()=>null);
        if(shell)return shell;
      }
      return new Response('This resource is not available offline.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
