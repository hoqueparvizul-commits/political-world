/* Versioned app shell, responsive repeat opens, and offline notes. */
const SHELL = 'political-world-shell-v115';
const DATA = 'political-world-readings-v1';
const OLD = 'political-world-shell-v66';
const SHELL_FILES = ['./', './app-shell-v65.css?v=97', './pw-dashboard-v81.css?v=115', './app-core-v65.js?v=115',
  './study-desk-animation.js?v=115', './documentaries.js?v=81', './lucide-0.460.0.min.js?v=pw1', './manifest.json',
  './political-world-header-logo.webp', './pencil-figure-192.png', './pw-study-learning.js?v=1', './pw-study-learning.css?v=2', './pw-app-update.js?v=1'];
// Removed Home-banner preview posters stay available on demand; they are not part of initial shell.
const versioned = /\/(app-shell-v65\.css|app-core-v65\.js|lucide-0\.460\.0\.min\.js)$/;
const reading = /\/data\/(notes|psir|mcq)\/|\/fallback-psir-|\/data\/(documentaries|university-notices|dictionary-index|dictionary-batch-\d+)\.json$/;
const offline = () => new Response('This resource is not available offline.', {
  status: 503, headers: {'Content-Type':'text/plain; charset=utf-8'}
});
self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL).then(async cache => {
    await Promise.all(SHELL_FILES.map(async path=>{
      try{await cache.add(new Request(path,{cache:'reload'}));}
      catch(error){if(path==='./'||/\.(?:js|css)(?:\?|$)/.test(path))throw error;}
    }));
    const shellUrl=new URL('./',self.registration.scope).href;
    const shell=await cache.match(shellUrl);
    const content=await shell?.text();
    const found=content?.match(/<meta\s+name=["']pw-release["']\s+content=["'](\d+)["']/i);
    const expected=SHELL.match(/v(\d+)$/)?.[1];
    if(!found||found[1]!==expected)throw new Error('App shell release does not match the worker; keep the previous working shell.');
    await self.skipWaiting();
  }));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(name => name.startsWith('political-world-shell-') && name!==SHELL && name!==OLD)
    .map(name => caches.delete(name)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  // Explicit version checks must never cache or return an old worker script.
  if(url.pathname===new URL('./sw.js',self.registration.scope).pathname&&url.searchParams.has('pw-version-check')){
    event.respondWith(fetch(new Request(request,{cache:'no-store'})).catch(()=>offline()));return;
  }
  // Stream videos using normal HTTP range semantics; avoid storing whole movies.
  if(request.headers.has('range')||/\.(mp4|webm|m4v)$/i.test(url.pathname))return;
  if(request.mode==='navigate'){
    const shell=caches.open(SHELL).catch(()=>null);
    const canonical=new URL('./',self.registration.scope).href;
    const eligible=url.pathname===new URL(canonical).pathname||url.pathname===new URL('index.html',canonical).pathname;
    const refresh=fetch(new Request(request,{cache:'reload'})).then(async result=>{
      const cache=await shell;
      if(cache&&eligible&&result.ok) await cache.put(canonical,result.clone()).catch(()=>{});
      return result;
    }).catch(()=>null);
    event.waitUntil(refresh.then(()=>{}));
    event.respondWith((async()=>{
      const cache=await shell;
      const saved=eligible ? await cache?.match(canonical).catch(()=>null) : null;
      if(!saved) return await refresh||offline();
      // Only a student-initiated update gets a longer network-first wait.
      // Regular startup remains bounded and offline saved shells still work.
      const waitMs=url.searchParams.has('pw-update')?6500:2500;
      const fast=await Promise.race([refresh,new Promise(resolve=>setTimeout(resolve,waitMs,null))]);
      return fast?.ok?fast:saved;
    })());
    return;
  }
  const isReading=reading.test(url.pathname);
  const isVersioned=(versioned.test(url.pathname)||/\/(study-desk-animation\.js|documentaries\.js|pw-dashboard-v81\.css|pw-study-learning\.(?:js|css)|pw-app-update\.js)$/.test(url.pathname))&&url.searchParams.has('v');
  if(isReading){
    // The previous cache-first strategy could serve old notes forever after updates.
    // Revalidate online, with bounded waiting when a previously read copy exists.
    const cachePromise=caches.open(DATA).catch(()=>null);
    const network=fetch(new Request(request,{cache:'no-cache'})).then(async result=>{
      const cache=await cachePromise;
      if(cache&&result.ok&&result.type==='basic')await cache.put(request,result.clone()).catch(()=>{});
      return result;
    }).catch(()=>null);
    event.waitUntil(network.then(()=>{}));
    event.respondWith((async()=>{
      const cache=await cachePromise;
      const saved=await cache?.match(request).catch(()=>null)
        ||await caches.match(request,{cacheName:OLD}).catch(()=>null);
      if(!saved)return await network||offline();
      const fresh=await Promise.race([network,new Promise(resolve=>setTimeout(resolve,2500,null))]);
      return fresh && (fresh.ok||fresh.status<500) ? fresh : saved;
    })());
    return;
  }
  event.respondWith((async()=>{
    const cache=await caches.open(SHELL).catch(()=>null);
    const hit=await cache?.match(request).catch(()=>null);
    if(hit&&isVersioned)return hit;
    try{
      const result=await fetch(new Request(request,{cache:!isVersioned?'no-cache':request.cache}));
      if(cache&&result.ok&&result.type==='basic')event.waitUntil(cache.put(request,result.clone()).catch(()=>{}));
      return result;
    }catch(_){
      if(hit)return hit;
      return offline();
    }
  })());
});
