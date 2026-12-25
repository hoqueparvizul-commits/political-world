/* Versioned app shell, responsive repeat opens, and offline notes. */
const SHELL = 'political-world-shell-v143';
const DATA = 'political-world-readings-v1';
const OLD = 'political-world-shell-v66';
const SHELL_FILES = ['./', './app-shell-v65.css?v=97', './pw-dashboard-v81.css?v=143', './app-core-v65.js?v=143',
  './study-desk-animation.js?v=115', './documentaries.js?v=143', './lucide-0.460.0.min.js?v=pw2', './manifest.json',
  './political-world-header-logo.webp', './pencil-figure-192.png', './pw-study-learning.js?v=143', './pw-study-learning.css?v=2', './pw-app-update.js?v=2'];
// Removed Home-banner preview posters stay available on demand; they are not part of initial shell.
const versioned = /\/(app-shell-v65\.css|app-core-v65\.js|lucide-0\.460\.0\.min\.js)$/;
const reading = /\/data\/(notes|psir|mcq)\/|\/fallback-psir-|\/data\/(documentaries|university-notices|dictionary-index|dictionary-batch-\d+|thinker-profiles|pyq-details)\.json$/;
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
// Old releases embedded every dossier in their cached core. Before removing
// the superseded shell, preserve their existing offline access by migrating
// the exact JSON text (never evaluate the script). Fresh installs do not
// request the detail chunk and existing reading caches are left untouched.
async function migrateEmbeddedThinkers(keys){
  try{
    const data=await caches.open(DATA),target=new URL('./data/thinker-profiles.json',self.registration.scope).href;
    if(await data.match(target))return;
    const old=keys.filter(name=>name.startsWith('political-world-shell-')&&name!==SHELL).sort((a,b)=>(Number(b.match(/v(\d+)$/)?.[1])||0)-(Number(a.match(/v(\d+)$/)?.[1])||0));
    for(const name of old){
      try{
        const shell=await caches.open(name),requests=await shell.keys();
        const release=name.match(/v(\d+)$/)?.[1];
        // Old workers can fetch the new core into their own old shell before
        // activation. Prefer the core explicitly tagged for this old release,
        // then inspect all other same-path cached copies for full dossiers.
        const candidates=requests.filter(r=>new URL(r.url).pathname.endsWith('/app-core-v65.js'))
          .sort((a,b)=>Number(new URL(b.url).searchParams.get('v')===release)-Number(new URL(a.url).searchParams.get('v')===release));
        for(const request of candidates){
          try{
            const response=await shell.match(request);if(!response)continue;
            const text=await response.text(),marker='const PW_THINKER_PROFILES = ',start=text.indexOf(marker);
            if(start<0)continue;
            const end=text.indexOf(';\n',start+marker.length);
            if(end<0||end-start>2000000)continue;
            const original=JSON.parse(text.slice(start+marker.length,end)),profiles=Object.create(null);
            for(const [id,p] of Object.entries(original)){
              if(!p||!Array.isArray(p.sections)||!p.sections.length||!p.sections.every(x=>x&&typeof x.title==='string'&&typeof x.body==='string')||!Array.isArray(p.references)||!p.references.every(r=>r&&typeof r.label==='string'&&/^https?:\/\//i.test(r.url)))continue;
              profiles[id]={sections:p.sections,references:p.references};
            }
            if(!Object.keys(profiles).length)continue;
            await data.put(target,new Response(JSON.stringify({version:1,profiles}),{headers:{'Content-Type':'application/json; charset=utf-8'}}));
            return;
          }catch(_){}
        }
      }catch(_){}
    }
  }catch(_){}
}
// Retain offline access to the old embedded question and bridge text across this shell change.
async function migrateEmbeddedStudyPayloads(keys){
  try{
    const data=await caches.open(DATA);
    const pyqUrl=new URL('./data/pyq-details.json',self.registration.scope).href;
    const bridgeUrl=new URL('./data/notes/bridge-bodies.json',self.registration.scope).href;
    let needPyq=!await data.match(pyqUrl),needBridge=!await data.match(bridgeUrl);
    if(!needPyq&&!needBridge)return;
    const old=keys.filter(n=>n.startsWith('political-world-shell-')&&n!==SHELL).sort((a,b)=>(Number(b.match(/v(\d+)$/)?.[1])||0)-(Number(a.match(/v(\d+)$/)?.[1])||0));
    const readJson=(text,name)=>{
      const marker='const '+name+' = ',start=text.indexOf(marker);
      if(start<0)return null;
      const end=text.indexOf(';\n',start+marker.length);
      if(end<0||end-start>2000000)return null;
      return JSON.parse(text.slice(start+marker.length,end));
    };
    const put=(url,x)=>data.put(url,new Response(JSON.stringify(x),{headers:{'Content-Type':'application/json; charset=utf-8'}}));
    for(const name of old){
      const cache=await caches.open(name),release=name.match(/v(\d+)$/)?.[1];
      const requests=(await cache.keys()).filter(r=>new URL(r.url).pathname.endsWith('/app-core-v65.js')).sort((a,b)=>Number(new URL(b.url).searchParams.get('v')===release)-Number(new URL(a.url).searchParams.get('v')===release));
      for(const request of requests){
        try{
          const response=await cache.match(request);if(!response)continue;
          const text=await response.text();
          if(needPyq){
            const v=readJson(text,'GU_VERIFIED_PYQS'),u=readJson(text,'UPLOADED_PYQ_SETS');
            const valid=rows=>Array.isArray(rows)&&rows.length&&rows.every(x=>x&&typeof x.q==='string'&&typeof x.code==='string');
            if(valid(v?.questions)&&valid(u)){await put(pyqUrl,{schema:1,verified:v.questions,uploaded:u});needPyq=false;}
          }
          if(needBridge){
            const rows=readJson(text,'PW_STUDY_BRIDGES');
            if(Array.isArray(rows)&&rows.length&&rows.every(x=>x&&typeof x.code==='string'&&typeof x.title==='string'&&typeof x.body==='string')){
              await put(bridgeUrl,{schema:1,bodies:Object.fromEntries(rows.map(b=>[b.code+'␟'+b.title,b.body]))});needBridge=false;
            }
          }
        }catch(_){}
        if(!needPyq&&!needBridge)return;
      }
    }
  }catch(_){}
}
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(async keys=>{
    await migrateEmbeddedThinkers(keys);
    await migrateEmbeddedStudyPayloads(keys);
    await Promise.all(keys.filter(name=>name.startsWith('political-world-shell-')&&name!==SHELL&&name!==OLD).map(name=>caches.delete(name)));
  }).then(()=>self.clients.claim()));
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
      // An automatic or optional manual update navigation gets a longer network-first wait.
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
