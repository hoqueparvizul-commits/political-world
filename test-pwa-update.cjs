/* Separate, real-browser migration regression. Run from release root after
 * npm install --no-save --no-package-lock playwright@1.51.1 and chromium setup.
 * Requires reachable exact historical commits; does not publish anything.
 */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{execFileSync}=require('node:child_process');
const root=process.cwd(),oldCommits={108:'3a3fe1d740e0aef248ee73723f8ee8cb145511cb',109:'219d664dde398357543fce6b431e3e8d3dd1154b'};
const shellFiles=['index.html','sw.js','app-core-v65.js','pw-dashboard-v81.css','app-shell-v65.css','pw-study-learning.js','pw-study-learning.css'];
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon'};
const fixture={};
for(const [release,commit] of Object.entries(oldCommits)){
  try{execFileSync('git',['cat-file','-e',commit+'^{commit}'],{stdio:'ignore'});}
  catch(_){execFileSync('git',['fetch','--no-tags','--depth=1','origin',commit],{stdio:'inherit'});}
  fixture[release]=new Map(shellFiles.map(file=>[file,execFileSync('git',['show',commit+':'+file],{maxBuffer:32*1024*1024})]));
  assert.ok(fixture[release].get('index.html').toString().includes('name="pw-release" content="'+release+'"'));
}
const current=Number(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/name="pw-release" content="(\d+)"/)?.[1]);
assert.ok(current>109,'Run on v110 or later candidate.');
const future=current+1;
let phase=108,slowNavigation=false,thinkerNetworkRequests=0,blockThinkerNetwork=false;
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost'),file=decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g,'')||'index.html';
  if(file==='data/thinker-profiles.json'){thinkerNetworkRequests++;if(blockThinkerNetwork){res.writeHead(503).end('Offline test');return;}}
  const location=path.resolve(root,file);
  if(!(location.startsWith(root+path.sep))){res.writeHead(403).end();return;}
  const reply=()=>{
    let bytes=fixture[phase]?.get(file);
    try{if(!bytes)bytes=fs.readFileSync(location);}catch(_){res.writeHead(404).end();return;}
    if(phase===future&&(file==='index.html'||file==='sw.js')){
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
    await page.waitForFunction(async()=>{
      const keys=await caches.keys();if(!keys.includes('political-world-shell-v109')||keys.includes('political-world-shell-v108'))return false;
      const cache=await caches.open('political-world-shell-v109'),response=await cache.match(new URL('app-core-v65.js?v=109',location.href).href);
      if(!response)return false;
      const text=await response.text(),marker='const PW_THINKER_PROFILES = ',start=text.indexOf(marker);
      if(start<0)return false;const end=text.indexOf(';\n',start+marker.length);
      try{return !!JSON.parse(text.slice(start+marker.length,end)).arendt.references.length;}catch(_){return false;}
    },null,{timeout:45000});
    phase=current;
    await page.reload();await expectVersion(current);await page.locator('#pwHomeCalendar').waitFor();
    await page.waitForFunction(()=>!!window.PWAppUpdate);
    const migrationTarget=origin+'/data/thinker-profiles.json';
    await page.waitForFunction(async url=>!!await (await caches.open('political-world-readings-v1')).match(url),migrationTarget,{timeout:45000});
    assert.equal(thinkerNetworkRequests,0,'Old embedded offline dossiers migrated locally without new startup download');
    const migrated=await page.evaluate(async url=>await (await (await caches.open('political-world-readings-v1')).match(url)).json(),migrationTarget);
    assert.ok(migrated.profiles.arendt.sections.length>0&&migrated.profiles.arendt.references.some(r=>r.url.includes('loc.gov')),'Exact old profile content migrated');
    await page.waitForFunction(async release=>{const names=await caches.keys();return names.includes('political-world-shell-v'+release)&&!names.includes('political-world-shell-v109');},current,{timeout:45000});
    await page.reload();await expectVersion(current);await page.locator('#pwHomeCalendar').waitFor();
    assert.equal(thinkerNetworkRequests,0,'Reopened updated Home still has no dossier network request');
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
    phase=future;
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
    await reload.click();await expectVersion(future);
    assert.notEqual(await page.evaluate(()=>performance.timeOrigin),pageInstance,'Only the explicit Reload button navigates');
    assert.equal(await page.evaluate(date=>JSON.parse(localStorage.getItem('pw_study_calendar_pins_v1'))[date][0],saved.date),'Migration test exam pin');
    assert.ok(await page.evaluate(async url=>!!await (await caches.open('political-world-readings-v1')).match(url),saved.url),'Real saved note survives all updates');
    console.log('PASS exact v108 → v109 slow-cache migration, latest Settings version, newer-release badge, no forced reader reload, offline button protection, explicit update and study data preservation.');
    await ctx.close();
  }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
