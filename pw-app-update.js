/* Automatic update on a fresh launch or safe Home resume. Never interrupt an engaged reader or quiz. */
(function(root){
  'use strict';
  const CHECK_GAP=90000,CHECK_TIMEOUT=7000,RESUME_GAP=15000,AUTO_RETRY_GAP=90000;
  const versionFromScript=text=>{const m=String(text||'').match(/^\s*const\s+SHELL\s*=\s*['"]political-world-shell-v(\d+)['"]\s*;/m);if(!m)return null;const n=Number(m[1]);return Number.isSafeInteger(n)&&n>0?n:null;};
  const currentVersion=()=>{const n=Number(document.querySelector('meta[name="pw-release"]')?.content);return Number.isSafeInteger(n)&&n>0?n:null;};
  let started=false,registration=null,inFlight=null,lastCheck=0,newer=null,status='',startupEligible=true,engaged=false,hiddenAt=0,resumeEligible=false,autoNavigated=false;
  const homeRoute=()=>!root.location.hash||root.location.hash==='#/home';
  function safeToNavigate(){const focus=document.activeElement;return !document.hidden&&!document.querySelector('dialog[open]')&&!(focus?.matches('input,textarea,select,[contenteditable=true]'));}
  function navigateToUpdate(){
    const version=currentVersion();if(autoNavigated||!newer||newer<=version||root.navigator.onLine===false)return false;
    const url=new URL(root.location.href);url.searchParams.set('pw-update',String(newer));url.searchParams.set('pw-update-at',String(Date.now()));autoNavigated=true;root.location.replace(url.href);return true;
  }
  function autoUpdate(){
    if(!newer||newer<=currentVersion()||!safeToNavigate()||!(startupEligible&&!engaged||resumeEligible&&homeRoute()))return false;
    const url=new URL(root.location.href),attempt=Number(url.searchParams.get('pw-update')),when=Number(url.searchParams.get('pw-update-at'));
    // One attempt per release during a short retry window. If network is slow
    // or the CDN is stale, keep the usable app instead of looping.
    if(attempt===newer&&Number.isFinite(when)&&Date.now()-when<AUTO_RETRY_GAP)return false;
    return navigateToUpdate();
  }
  function clearCompletedUpdate(){try{const url=new URL(root.location.href),v=Number(url.searchParams.get('pw-update'));if(v&&currentVersion()>=v){url.searchParams.delete('pw-update');url.searchParams.delete('pw-update-at');root.history.replaceState(root.history.state,'',url.href);}}catch(_){}}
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
    if(message)message.textContent=available?'Version '+newer+' is available. It will install automatically when you reopen or refresh the app.':status;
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
        // Install assets in the background. The visible document is replaced
        // only at the start of a fresh session or a safe Home resume.
        if(registration)registration.update().catch(()=>{});
        autoUpdate();
        return newer;
      }catch(_){status='Could not check for updates. Try again when connected.';return null;}
      finally{clearTimeout(timeout);inFlight=null;startupEligible=false;resumeEligible=false;paint();}
    })();paint();return inFlight;
  }
  function mount(host){
    if(!host)return;
    host.innerHTML='<h2 id="pwAppVersionTitle">App version</h2><p class="pw-muted" data-pw-current-release></p><p class="pw-muted" role="status" data-pw-update-status></p><div class="pw-row mt-2"><button type="button" class="pw-button" data-pw-check-update>Check for updates</button><button type="button" class="pw-button pw-button-primary" data-pw-update-now hidden>Reload to update</button></div>';
    host.querySelector('[data-pw-check-update]').onclick=()=>check(true);
    host.querySelector('[data-pw-update-now]').onclick=()=>{
      const v=currentVersion();
      if(!newer||newer<=v||root.navigator.onLine===false||inFlight||document.querySelector('dialog[open]'))return;
      // Optional manual shortcut; normal opens and refreshes do not require it.
      navigateToUpdate();
    };
    paint();
  }
  function start(){
    if(started)return;started=true;clearCompletedUpdate();
    const engagedNow=()=>{engaged=true;startupEligible=false;resumeEligible=false;};
    ['pointerdown','keydown','wheel','touchstart'].forEach(type=>document.addEventListener(type,engagedNow,{capture:true,passive:true}));
    const foreground=()=>{if(!document.hidden)check(false);};
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){hiddenAt=Date.now();startupEligible=false;return;}
      if(hiddenAt&&Date.now()-hiddenAt>=RESUME_GAP&&homeRoute()){resumeEligible=true;check(true);}else foreground();
      hiddenAt=0;
    });
    root.addEventListener('pageshow',event=>{if(event.persisted&&homeRoute()){resumeEligible=true;check(true);}else foreground();});
    root.addEventListener('focus',foreground);
    root.addEventListener('online',()=>check(true));
    root.addEventListener('offline',()=>{status='Offline. Your saved study data remains on this device.';paint();});
    const begin=()=>{
      const nav=root.navigator;
      if('serviceWorker' in nav&&!root.location.hostname.endsWith('chatgpt.site')&&(root.location.protocol==='https:'||root.location.hostname==='localhost')){
        nav.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{registration=r;}).catch(()=>{});
        nav.serviceWorker.addEventListener('controllerchange',foreground);
      }
      // Every new document gets a fresh check, even if the previous app was
      // closed while an older cached shell was on screen.
      if(!document.hidden)check(true);
    };
    const idle=()=>{if('requestIdleCallback' in root)root.requestIdleCallback(begin,{timeout:1800});else setTimeout(begin,650);};
    if(document.readyState==='complete')idle();else root.addEventListener('load',idle,{once:true});
    setInterval(foreground,180000);
  }
  const api={start,mount,check,versionFromScript};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PWAppUpdate=api;
})(typeof window!=='undefined'?window:globalThis);
