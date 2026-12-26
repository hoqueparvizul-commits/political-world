/* Separate, real-browser migration regression. Run from release root after
 * npm install --no-save --no-package-lock playwright@1.51.1 and chromium setup.
 * Requires reachable exact historical commits; does not publish anything.
 */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const root=process.cwd(),oldCommits={108:'3a3fe1d740e0aef248ee73723f8ee8cb145511cb',109:'219d664dde398357543fce6b431e3e8d3dd1154b',128:'de6849ce3df7aa3c252a7c8efd9b1e13ce30bc54'};
const shellFiles=['index.html','sw.js','app-core-v65.js','pw-dashboard-v81.css','app-shell-v65.css','pw-study-learning.js','pw-study-learning.css'];
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon'};
const fixture={};
for(const [release,commit] of Object.entries(oldCommits)){
  try{execFileSync('git',['cat-file','-e',commit+'^{commit}'],{stdio:'ignore'});}
  catch(_){execFileSync('git',['fetch','--no-tags','--depth=1','origin',commit],{stdio:'inherit'});}
  fixture[release]=new Map((release==='128'?[...shellFiles,'pw-app-update.js']:shellFiles).map(file=>[file,execFileSync('git',['show',commit+':'+file],{maxBuffer:32*1024*1024})]));
  assert.ok(fixture[release].get('index.html').toString().includes('name="pw-release" content="'+release+'"'));
}
const current=Number(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/name="pw-release" content="(\d+)"/)?.[1]);
assert.ok(current>109,'Run on v110 or later candidate.');
const future=current+1;
let phase=108,slowNavigation=false,thinkerNetworkRequests=0,blueprintNetworkRequests=0,blockBlueprintPath='',blockThinkerNetwork=false,holdWorker=false,automaticUpdateRequests=0;
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost'),file=decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g,'')||'index.html';
  if(file.startsWith('data/notes/blueprints/')){blueprintNetworkRequests++;if(file===blockBlueprintPath){res.writeHead(503).end('Offline summary test');return;}}
  if(file==='data/thinker-profiles.json'){thinkerNetworkRequests++;if(blockThinkerNetwork){res.writeHead(503).end('Offline test');return;}}
  if(file==='index.html'&&url.searchParams.has('pw-update'))automaticUpdateRequests++;
  const location=path.resolve(root,file);
  if(!(location.startsWith(root+path.sep))){res.writeHead(403).end();return;}
  const reply=()=>{
    let bytes=fixture[phase]?.get(file);
    try{if(!bytes)bytes=fs.readFileSync(location);}catch(_){res.writeHead(404).end();return;}
    if(phase===future&&(file==='index.html'||file==='sw.js'&&(!holdWorker||url.searchParams.has('pw-version-check')))){
      let value=bytes.toString('utf8');
      if(file==='index.html')value=value.replace('name="pw-release" content="'+current+'"','name="pw-release" content="'+future+'"').replaceAll('?v='+current,'?v='+future);
      else value=value.replace('political-world-shell-v'+current,'political-world-shell-v'+future).replaceAll('?v='+current,'?v='+future);
      bytes=Buffer.from(value);
    }
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(bytes);
  };
  if(slowNavigation&&file==='index.html')setTimeout(reply,3200);else reply();
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin='http://localhost:'+server.address().port, browser=await chromium.launch({headless:true});
  try{
    const ctx=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',serviceWorkers:'allow'});
    const page=await ctx.newPage();page.setDefaultTimeout(40000);
    // Do not assert on the immediate result of an asynchronous cache probe.
    // Navigation can load a new HTML document before its new worker activates.
    const poll=async (label,probe,timeout=45000)=>{
      const deadline=Date.now()+timeout;let last;
      do{
        last=await probe();
        if(last.ready)return last;
        await new Promise(resolve=>setTimeout(resolve,250));
      }while(Date.now()<deadline);
      throw new Error(label+' timed out: '+JSON.stringify(last));
    };

    await page.addInitScript(()=>{localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes');});
    const version=()=>page.locator('meta[name="pw-release"]').getAttribute('content');
    const expectVersion=n=>page.waitForFunction(n=>document.querySelector('meta[name="pw-release"]')?.content===String(n),n);
    await page.goto(origin+'/#/home');await page.locator('#pwHomeCalendar').waitFor();await expectVersion(108);
    assert.equal(await page.locator('#pwSmartPlanner').count(),1,'Exact v108 contains the former Home planner');
    for(const icon of ['book-open','calendar-days','bell','home'])await page.locator('svg[data-lucide="'+icon+'"]').first().waitFor({state:'attached'});
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:45000});
    const saved=await page.evaluate(async()=>{
      const now=new Date(),date=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
      localStorage.setItem('pw_study_calendar_pins_v1',JSON.stringify({[date]:['Migration test exam pin']}));
      const url=new URL('data/notes/DU-DSC3-UGCF22.json',location.href).href;const response=await fetch(url);await response.arrayBuffer();
      const cache=await caches.open('political-world-readings-v1');
      if(!await cache.match(url))throw new Error('Actual old-version note did not cache.');
      return {date,url};
    });
    phase=109;slowNavigation=true;
    await page.reload();await page.locator('#pwHomeCalendar').waitFor();
    assert.ok(['108','109'].includes(await version()),'Old shell fallback remains usable during a slow update');
    // Already-open historical clients have no update listener; another
    // normal foreground/reopen is needed (never pretend they update instantly).
    slowNavigation=false;
    await page.evaluate(async()=>{const r=await navigator.serviceWorker.ready;try{await r.update();}catch(_){}});
    await page.reload();await expectVersion(109);await page.locator('#pwHomeCalendar').waitFor();
    assert.equal(await page.locator('#pwSmartPlanner,#pwSmartRevision').count(),0,'Exact v109 restores clean Home');
    for(const icon of ['book-open','calendar-days','bell','home'])await page.locator('svg[data-lucide="'+icon+'"]').first().waitFor({state:'attached'});
    assert.equal(await page.evaluate(date=>JSON.parse(localStorage.getItem('pw_study_calendar_pins_v1'))[date][0],saved.date),'Migration test exam pin');
    await poll('Historical v109 embedded profile readiness',()=>page.evaluate(async()=>{
      const keys=await caches.keys();
      const cache=keys.includes('political-world-shell-v109')?await caches.open('political-world-shell-v109'):null;
      const assets=cache?await cache.keys():[];
      const response=await cache?.match(new URL('app-core-v65.js?v=109',location.href).href);
      let complete=false;
      if(response){
        const text=await response.text(),marker='const PW_THINKER_PROFILES = ',start=text.indexOf(marker);
        if(start>=0)try{complete=!!JSON.parse(text.slice(start+marker.length,text.indexOf(';\n',start+marker.length))).arendt.references.length;}catch(_){}
      }
      return {ready:complete&&keys.includes('political-world-shell-v109')&&!keys.includes('political-world-shell-v108'),keys,coreAssets:assets.filter(r=>new URL(r.url).pathname.endsWith('/app-core-v65.js')).map(r=>r.url),complete};
    }));
    phase=current;
    await page.reload();await expectVersion(current);await page.locator('#pwHomeCalendar').waitFor();
    await page.waitForFunction(()=>!!window.PWAppUpdate);
    const migrationTarget=origin+'/data/thinker-profiles.json';
    // The network-loaded document may precede worker installation. Explicitly
    // start an update and await activation/migration by observing cache state.
    await page.evaluate(async()=>{const r=await navigator.serviceWorker.ready;await r.update();});
    // v109 is an exact historical but incompatible source: 198 embedded blueprint
    // papers, of which only 60 are byte-exact with the current immutable groups.
    // Do not delete the old shell until every old value is safely recovered.
    const oldCoreSha=createHash('sha256').update(fixture[109].get('app-core-v65.js')).digest('hex');
    const currentCore=fs.readFileSync(path.join(root,'app-core-v65.js'),'utf8'),marker='const PW_BLUEPRINT_INDEX = ',start=currentCore.indexOf(marker);
    assert.ok(start>=0,'Current immutable blueprint directory is present');
    const index=JSON.parse(currentCore.slice(start+marker.length,currentCore.indexOf(';\n',start+marker.length)));
    const compatible=['gu','du','rtu'].map(name=>({name,sha:index[name][0]}));
    const migration=await poll('Offline dossier migration and modern worker activation',()=>page.evaluate(async ({url,release,oldCoreSha,compatible})=>{
      const keys=await caches.keys(),data=keys.includes('political-world-readings-v1')?await caches.open('political-world-readings-v1'):null;
      const response=await data?.match(url);
      let profile=null,error=null;
      if(response)try{profile=(await response.json()).profiles.arendt;}catch(e){error=String(e);}
      const registration=await navigator.serviceWorker.getRegistration();
      const states={active:registration?.active?.state,waiting:registration?.waiting?.state,installing:registration?.installing?.state,controller:navigator.serviceWorker.controller?.state};
      const digest=async response=>response?.ok?Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await response.arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join(''):null;
      const historical=keys.includes('political-world-shell-v109')?await caches.open('political-world-shell-v109'):null;
      const retained=await digest(await historical?.match(new URL('app-core-v65.js?v=109',location.href).href));
      const migratedGroups=await Promise.all(compatible.map(async group=>({name:group.name,sha:await digest(await data?.match(new URL('data/notes/blueprints/'+group.sha+'.json',location.href).href))})));
      const ready=keys.includes('political-world-shell-v'+release)&&keys.includes('political-world-shell-v109')&&retained===oldCoreSha&&migratedGroups.every((group,i)=>group.sha===compatible[i].sha)&&!!profile?.sections?.length&&profile.references?.some(r=>r.url.includes('loc.gov'))&&states.controller==='activated';
      return {ready,keys,states,profile:ready?profile:null,responseFound:!!response,error,retained,migratedGroups};
    },{url:migrationTarget,release:current,oldCoreSha,compatible}));
    assert.equal(migration.retained,oldCoreSha,'Exact incompatible historical core is retained, never discarded');
    assert.deepEqual(migration.migratedGroups,compatible,'Compatible historical GU, DU and RTU summary groups migrated byte-exactly');
    assert.equal(blueprintNetworkRequests,0,'Historical compatible summaries migrated locally without a new startup download');
    assert.equal(thinkerNetworkRequests,0,'Old embedded offline dossiers migrated locally without new startup download');
    assert.ok(migration.profile.sections.length>0&&migration.profile.references.some(r=>r.url.includes('loc.gov')),'Exact old profile content migrated');
    await page.reload();await expectVersion(current);await page.locator('#pwHomeCalendar').waitFor();
    assert.equal(thinkerNetworkRequests,0,'Reopened updated Home still has no dossier network request');
    // An incompatible historical JNU group must not silently supply stale or
    // truncated summaries. Block its exact current chunk, then retry online.
    blockBlueprintPath='data/notes/blueprints/'+index.jnu[0]+'.json';
    const expectedSummary=JSON.parse(fs.readFileSync(path.join(root,blockBlueprintPath),'utf8')).papers.find(([code])=>code==='JNU::PO501')[1].find(([i])=>i===0)[1];
    await page.evaluate(()=>{activateCampusFromPicker('jnu');openPaper('JNU::PO501',0);});
    const details=page.locator('.pw-reader-utilities');if(await details.getAttribute('open')===null)await details.locator('summary').click();
    await page.getByText('Revision summary unavailable. Reconnect or retry.',{exact:true}).waitFor();
    assert.ok(await page.locator('#copyNoteBtn').isDisabled(),'Incompatible old summary cannot produce a partial copy');
    assert.ok(await page.locator('#printNoteBtn').isDisabled(),'Incompatible old summary cannot produce a partial print');
    assert.equal(await page.evaluate(()=>Object.hasOwn(pwReaderPaper('JNU::PO501').units[0],'examBlueprint')),false,'Stale cached summary never substituted');
    blockBlueprintPath='';
    await page.getByRole('button',{name:'Retry revision summary',exact:true}).click();
    await page.waitForFunction(()=>!document.querySelector('#copyNoteBtn')?.disabled&&!document.querySelector('#printNoteBtn')?.disabled);
    assert.equal(await page.evaluate(()=>pwReaderPaper('JNU::PO501').units[0].examBlueprint),expectedSummary,'Retry loads exact current immutable summary');
    await page.locator('[data-nav="study"]:visible').first().click();await page.locator('#pwHomeCalendar').waitFor();
    blockThinkerNetwork=true;
    await page.evaluate(()=>openThinkerModal('arendt'));
    await page.locator('.pw-thinker-prose[data-pw-dossier-ready="true"]').waitFor();
    assert.ok(await page.locator('.pw-thinker-prose a[href*="loc.gov"]').count()>0,'Migrated old dossier survives blocked network');
    blockThinkerNetwork=false;
    await page.locator('[data-nav="study"]:visible').first().click();
    await page.locator('#pwHomeCalendar').waitFor();
    await page.evaluate(()=>window.PWAppUpdate.check(true));
    assert.equal(await page.locator('#pwToolsShortcut').getAttribute('data-pw-update-available'),null,'No indicator when app version is current');
    await page.locator('#pwToolsShortcut').click();
    await page.locator('#pwAppUpdateSettings').getByText('Version '+current,{exact:true}).waitFor();
    assert.equal(await page.locator('[data-pw-update-now]').getAttribute('hidden'),'');
    assert.equal(await page.locator('[data-pw-update-now]').isVisible(),false);
    // A new server release while a real notes reader is open must NOT reload.
    await page.evaluate(()=>{activateCampusFromPicker('du');openPaper('DU::DSC-3',0);});
    await page.locator('nav[aria-label="Topics in this unit"] [data-open-topic]').first().click();
    const topic=await page.locator('#single-topic-title').innerText();
    await page.locator('.unit-note-reading [data-ed-block]').first().waitFor();
    const pageInstance=await page.evaluate(()=>performance.timeOrigin);
    phase=future;holdWorker=true;
    await page.evaluate(()=>window.dispatchEvent(new Event('online')));
    await page.locator('#pwToolsShortcut[data-pw-update-available]').waitFor();
    assert.equal(await page.evaluate(()=>performance.timeOrigin),pageInstance,'Foreground/reconnect update check never reloads reader');
    assert.equal(await page.locator('#single-topic-title').innerText(),topic);
    assert.equal(await version(),String(current),'Visible app still runs its original release');
    await page.locator('#pwToolsShortcut').click();
    const settings=page.locator('#pwAppUpdateSettings');
    await settings.getByText('Version '+future+' is available.',{exact:false}).waitFor();
    const reload=settings.locator('[data-pw-update-now]');
    await ctx.setOffline(true);await page.waitForFunction(()=>navigator.onLine===false);
    assert.ok(await reload.isDisabled(),'Update disabled when offline');
    await ctx.setOffline(false);await page.waitForFunction(()=>navigator.onLine===true);
    await page.waitForFunction(()=>!document.querySelector('[data-pw-update-now]').disabled);
    // Never click the optional Settings button. Simulate an installed-app
    // relaunch under slow network, with a briefly stale worker from the CDN.
    // Normal navigation falls back to the old shell; the new startup check
    // must navigate automatically once, waiting for a fresh document.
    const cachedRelease=await page.evaluate(async release=>{
      const cache=await caches.open('political-world-shell-v'+release);
      const html=await (await cache.match(new URL('./',location.href).href))?.text();
      return html?.includes('name="pw-release" content="'+release+'"');
    },current);
    assert.ok(cachedRelease,'Stale shell fixture exists before cold reopen');
    slowNavigation=true;
    try{await page.goto(origin+'/?cold-reopen=1#/home');}catch(error){if(!/ERR_ABORTED|navigation.*interrupt/i.test(String(error)))throw error;}
    await expectVersion(future);await page.locator('#pwHomeCalendar').waitFor();
    assert.equal(automaticUpdateRequests,1,'Fresh launch automatically retries stale cache exactly once, with no Settings click');
    assert.notEqual(await page.evaluate(()=>performance.timeOrigin),pageInstance,'Cold reopen loads the new release automatically');
    assert.ok(!new URL(page.url()).searchParams.has('pw-update'),'Successful update clears retry marker');
    holdWorker=false;slowNavigation=false;
    await page.reload();await expectVersion(future);await page.locator('#pwHomeCalendar').waitFor();
    assert.equal(await page.evaluate(date=>JSON.parse(localStorage.getItem('pw_study_calendar_pins_v1'))[date][0],saved.date),'Migration test exam pin');
    assert.ok(await page.evaluate(async url=>!!await (await caches.open('political-world-readings-v1')).match(url),saved.url),'Real saved note survives all updates');
    console.log('PASS exact v108 → v109 slow-cache migration, latest Settings version, newer-release badge, no forced reader reload, offline button protection, automatic cold reopen from stale cache and study data preservation.');
    await ctx.close();
    // Exact installed previous v128 has the opt-in updater. The first normal
    // new launch against the published modern version must need no Settings
    // click, and user data is retained across the previous-version worker.
    phase=128;
    const prior=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',serviceWorkers:'allow'});
    await prior.addInitScript(()=>{localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes');});
    const oldPage=await prior.newPage();await oldPage.goto(origin+'/#/home');await oldPage.locator('#pwHomeCalendar').waitFor();
    await oldPage.waitForFunction(()=>document.querySelector('meta[name="pw-release"]')?.content==='128'&&!!navigator.serviceWorker.controller,null,{timeout:45000});
    await oldPage.evaluate(()=>localStorage.setItem('pw-upgrade-preservation-test','keep'));
    await oldPage.close();phase=current;
    const reopened=await prior.newPage();await reopened.goto(origin+'/#/home');await reopened.locator('#pwHomeCalendar').waitFor();
    await reopened.waitForFunction(n=>document.querySelector('meta[name="pw-release"]')?.content===String(n),current,{timeout:45000});
    assert.equal(await reopened.evaluate(()=>localStorage.getItem('pw-upgrade-preservation-test')),'keep','Installing current release from exact v128 preserves device storage');
    // Both payloads were embedded in v128. The new worker must retain them locally
    // on upgrade, without a fresh question/bridge download or lost offline access.
    await reopened.waitForFunction(async()=>{
      const c=await caches.open('political-world-readings-v1');
      return !!await c.match(new URL('./data/pyq-details.json',location.href).href)&&!!await c.match(new URL('./data/notes/bridge-bodies.json',location.href).href);
    },null,{timeout:45000});
    await prior.setOffline(true);
    const migrated=await reopened.evaluate(async()=>{
      const a=await fetch('./data/pyq-details.json'),b=await fetch('./data/notes/bridge-bodies.json');
      const qa=await a.json(),br=await b.json();
      return [a.status,b.status,qa.verified.length,qa.uploaded.length,Object.keys(br.bodies).length];
    });
    assert.equal(migrated[0],200);assert.equal(migrated[1],200);
    assert.ok(migrated[2]>0&&migrated[3]>0&&migrated[4]>0,'Embedded previous PYQs and supplemental readings survive offline upgrade');
    await prior.setOffline(false);
    console.log('PASS previous installed v128 → current after close/reopen, without Settings.');
    await prior.close();
  }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
