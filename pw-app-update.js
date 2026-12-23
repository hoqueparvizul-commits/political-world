/* Device-local, opt-in app version refresh; no automatic reload or cache clearing. */
(function(root){
  'use strict';
  const CHECK_GAP=90000,CHECK_TIMEOUT=7000;
  const versionFromScript=text=>{const m=String(text||'').match(/^\s*const\s+SHELL\s*=\s*['"]political-world-shell-v(\d+)['"]\s*;/m);if(!m)return null;const n=Number(m[1]);return Number.isSafeInteger(n)&&n>0?n:null;};
  const currentVersion=()=>{const n=Number(document.querySelector('meta[name="pw-release"]')?.content);return Number.isSafeInteger(n)&&n>0?n:null;};
  let started=false,registration=null,inFlight=null,lastCheck=0,newer=null,status='';
  function paint(){
    const version=currentVersion(),available=version!=null&&newer!=null&&newer>version;
    const button=document.getElementById('pwToolsShortcut');
    if(button){
      button.toggleAttribute('data-pw-update-available',available);
      button.setAttribute('aria-label',available?'Study tools and settings, app update available':'Study tools and settings');
      button.title=available?'App update available':'Study tools and settings';
    }
    const host=document.getElementById('pwAppUpdateSettings');
    if(!host)return;
    const label=host.querySelector('[data-pw-current-release]'),message=host.querySelector('[data-pw-update-status]'),reload=host.querySelector('[data-pw-update-now]'),checkButton=host.querySelector('[data-pw-check-update]');
    if(label)label.textContent=version?'Version '+version:'Version unavailable';
    if(message)message.textContent=available?'Version '+newer+' is available. Reload when you are ready.':status;
    if(reload){reload.hidden=!available;reload.disabled=root.navigator.onLine===false||!!inFlight;}
    if(checkButton)checkButton.disabled=!!inFlight;
  }
  async function check(force=false){
    if(document.hidden&&!force)return null;
    if(!currentVersion())return null;
    if(root.navigator.onLine===false){status='Offline. Your saved study data remains on this device.';paint();return null;}
    if(inFlight)return inFlight;
    if(!force&&Date.now()-lastCheck<CHECK_GAP){return newer;}
    lastCheck=Date.now();status='Checking for updates…';
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),CHECK_TIMEOUT);
    const url=new URL('./sw.js',document.baseURI);url.searchParams.set('pw-version-check',String(Date.now()));
    inFlight=(async()=>{
      try{
        // Old workers may intercept normal fetches; the unique check URL plus
        // network-only handler in the revised worker prevents stale versions.
        const response=await fetch(url,{cache:'no-store',signal:controller.signal});
        if(!response.ok)throw new Error('Update service unavailable.');
        const found=versionFromScript(await response.text());
        if(found==null)throw new Error('Release marker unavailable.');
        const version=currentVersion();newer=found>version?found:null;
        status=newer?'':'You are using the latest published version.';
        // Service worker update is independent of the visible page. Never
        // reload automatically on updatefound or controllerchange.
        if(registration)registration.update().catch(()=>{});
        return newer;
      }catch(_){status='Could not check for updates. Try again when connected.';return null;}
      finally{clearTimeout(timeout);inFlight=null;paint();}
    })();paint();return inFlight;
  }
  function mount(host){
    if(!host)return;
    host.innerHTML='<h2 id="pwAppVersionTitle">App version</h2><p class="pw-muted" data-pw-current-release></p><p class="pw-muted" role="status" data-pw-update-status></p><div class="pw-row mt-2"><button type="button" class="pw-button" data-pw-check-update>Check for updates</button><button type="button" class="pw-button pw-button-primary" data-pw-update-now hidden>Reload to update</button></div>';
    host.querySelector('[data-pw-check-update]').onclick=()=>check(true);
    host.querySelector('[data-pw-update-now]').onclick=()=>{
      const v=currentVersion();
      if(!newer||newer<=v||root.navigator.onLine===false||inFlight||document.querySelector('dialog[open]'))return;
      // Explicit user choice from Settings only. Use a fresh navigation URL;
      // the worker grants this update navigation a longer network-first wait.
      const url=new URL(root.location.href);url.searchParams.set('pw-update',String(newer));url.searchParams.set('pw-update-at',String(Date.now()));root.location.replace(url.href);
    };
    paint();
  }
  function start(){
    if(started)return;started=true;
    const foreground=()=>{if(!document.hidden)check(false);};
    document.addEventListener('visibilitychange',foreground);
    root.addEventListener('pageshow',foreground);
    root.addEventListener('focus',foreground);
    root.addEventListener('online',()=>check(true));
    root.addEventListener('offline',()=>{status='Offline. Your saved study data remains on this device.';paint();});
    const begin=()=>{
      const nav=root.navigator;
      if('serviceWorker' in nav&&!root.location.hostname.endsWith('chatgpt.site')&&(root.location.protocol==='https:'||root.location.hostname==='localhost')){
        nav.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{registration=r;}).catch(()=>{});
        nav.serviceWorker.addEventListener('controllerchange',foreground);
      }
      foreground();
    };
    const idle=()=>{if('requestIdleCallback' in root)root.requestIdleCallback(begin,{timeout:1800});else setTimeout(begin,650);};
    if(document.readyState==='complete')idle();else root.addEventListener('load',idle,{once:true});
    setInterval(foreground,180000);
  }
  const api={start,mount,check,versionFromScript};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PWAppUpdate=api;
})(typeof window!=='undefined'?window:globalThis);
