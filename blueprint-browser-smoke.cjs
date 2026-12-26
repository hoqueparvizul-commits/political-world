'use strict';
// Run in the integrated checkout using normal hosted Playwright. Only synthetic browser storage.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=process.argv[2]?path.resolve(process.argv[2]):__dirname,core=fs.readFileSync(path.join(root,'app-core-v65.js'),'utf8');
const parse=(name)=>JSON.parse(core.slice(core.indexOf('const '+name+' = ')+('const '+name+' = ').length,core.indexOf(';\n',core.indexOf('const '+name+' = '))));
const idx=parse('PW_BLUEPRINT_INDEX'),code='DU::DSC-3',entry=Object.values(idx).find(v=>Object.hasOwn(v[1],code)),rel='data/notes/blueprints/'+entry[0]+'.json',data=JSON.parse(fs.readFileSync(path.join(root,rel),'utf8')),expected=data.papers.find(([c])=>c===code)[1].find(([i])=>i===0)[1];
assert.ok(expected.length>0);
let blocked=false,requests=[];
const server=http.createServer((req,res)=>{
 const n=new URL(req.url,'http://local').pathname.slice(1)||'index.html';
 if(n==='seed.html'){res.writeHead(200,{'Content-Type':'text/html'});res.end('<!doctype html><title>Synthetic cache seed</title>');return}
 requests.push(n);
 if(blocked&&n===rel){res.writeHead(503,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end('Synthetic unavailable');return}
 const p=path.resolve(root,n);try{assert.ok(p.startsWith(root+'/')); const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'}[path.extname(p)]||'application/octet-stream';res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'});res.end(fs.readFileSync(p))}catch{res.writeHead(404);res.end()}
});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true});
try{
 const init=async(page)=>page.addInitScript(()=>{localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes');});
 const current=async page=>{await page.evaluate(({code})=>{activateCampusFromPicker('du');openPaper(code,0);},{code});await page.locator('#copyNoteBtn').waitFor({state:'attached'});const details=page.locator('.pw-reader-utilities');if((await details.getAttribute('open'))===null)await details.locator('summary').click()};
 const capture=async(page)=>page.evaluate(()=>{window.__copy=[];window.__print=0;copyTextSafe=text=>window.__copy.push(text);window.print=()=>window.__print++});
 const ok=async page=>page.waitForFunction(()=>!document.querySelector('#copyNoteBtn')?.disabled&&!document.querySelector('#printNoteBtn')?.disabled);
 const copy=async page=>{await page.locator('#copyNoteBtn').click();const text=await page.evaluate(()=>window.__copy.at(-1));assert.ok(text.includes('EXAM BLUEPRINT:\n'+expected));await page.locator('#printNoteBtn').click();assert.equal(await page.evaluate(()=>window.__print),1)};
 for(const width of [360,390,820,1366]){
  const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'}),page=await c.newPage();await init(page);requests=[];blocked=true;await page.goto(origin);await page.locator('#pwHomeCalendar').waitFor();assert.equal(requests.filter(x=>x.includes('/blueprints/')).length,0,'fresh Home never downloads summaries');
  await capture(page);await current(page);await page.getByText('Revision summary unavailable. Reconnect or retry.',{exact:true}).waitFor();assert.ok(await page.locator('#copyNoteBtn').isDisabled());assert.ok(await page.locator('#printNoteBtn').isDisabled());assert.equal(await page.evaluate(()=>window.__copy.length+window.__print),0);
  await page.locator('[data-open-topic]').first().waitFor();assert.equal(await page.evaluate(()=>state.openPaperCode),code);
  blocked=false;await page.getByRole('button',{name:'Retry revision summary',exact:true}).click();await ok(page);await copy(page);
  assert.deepEqual([...new Set(requests.filter(x=>x.includes('/blueprints/')))],[rel]);assert.equal(await page.evaluate(()=>pwReaderPaper('DU::DSC-3').units[0].examBlueprint),expected);
  await c.close();console.log('PASS fresh Home lazy, active reader fail/retry, exact summary copy/print '+width);
 }
 // Seed the previous shell with a synthetic minimal old-source metadata fixture.
 // The VM test separately uses complete exact real v148 and v149 core files.
 const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'allow',reducedMotion:'reduce'}),page=await c.newPage();await init(page);
 await page.goto(origin+'seed.html');const release=Number(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<meta\s+name=['"]pw-release['"]\s+content=['"](\d+)['"]/)[1]);const papers=parse('OTHER_UNIV_PAPERS').du.filter(p=>Object.hasOwn(entry[1],p.code));for(const paper of papers){for(const [i,v] of data.papers.find(([c])=>c===paper.code)[1])paper.units[i].examBlueprint=v;}
 const oldText='const GU_PAPERS = [];\nconst OTHER_UNIV_PAPERS = '+JSON.stringify({du:papers})+';\n';
 await page.evaluate(async({release,oldText})=>{const c=await caches.open('political-world-shell-v'+(release-1));await c.put(new URL('app-core-v65.js?v='+(release-1),location.href),new Response(oldText,{headers:{'Content-Type':'text/javascript'}}));},{release,oldText});
 blocked=true;requests=[];await page.goto(origin);await page.locator('#pwHomeCalendar').waitFor();await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:45000});
 await page.waitForFunction(async rel=>!!await (await caches.open('political-world-readings-v1')).match(new URL(rel,location.href)),rel,{timeout:45000});
 await capture(page);await current(page);await ok(page);await copy(page);assert.ok(await page.evaluate(async rel=>(await (await caches.open('political-world-readings-v1')).match(new URL(rel,location.href))).ok,rel));
 // Explicit offline paper readiness incorporates the verified blueprint, plus original note chunks.
 await page.locator('[data-pw-download-paper]').click();await page.waitForFunction(()=>document.querySelector('[data-pw-download-paper]')?.textContent.includes('Offline ready'),null,{timeout:45000});
 assert.ok(await page.evaluate(async code=>pwOfflinePaperReady(code),code));assert.ok((await page.evaluate(code=>pwPaperOfflinePaths(code),code)).includes(rel));
 // Remove only the UI memory by reload; server denies this resource throughout.
 await page.reload();await page.locator('#copyNoteBtn').waitFor({state:'attached'});await capture(page);const d=page.locator('.pw-reader-utilities');if((await d.getAttribute('open'))===null)await d.locator('summary').click();await ok(page);await copy(page);
 await c.close();console.log('PASS actual SW previous cached-core migration, explicit offline path, reload and exact copy while blueprint network unavailable');
 // Verified BHU minor aliases use the exact canonical immutable group without mixing saved routes.
 const minor='BHU::POLMN81',major='BHU::POLMJ81',unit=4,group=Object.values(idx).find(v=>Object.hasOwn(v[1],major)),minorRel='data/notes/blueprints/'+group[0]+'.json',minorExpected=JSON.parse(fs.readFileSync(path.join(root,minorRel))).papers.find(([code])=>code===major)[1].find(([i])=>i===unit)[1];
 const mc=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),mp=await mc.newPage();await init(mp);
 let minorBlocked=true,minorRequests=0;await mp.route('**/'+minorRel,async route=>{minorRequests++;if(minorBlocked)await route.fulfill({status:503,body:'Synthetic temporary failure'});else await route.continue()});
 await mp.goto(origin);await mp.locator('#pwHomeCalendar').waitFor();assert.equal(minorRequests,0);
 await capture(mp);await mp.evaluate(({minor,unit})=>{activateCampusFromPicker('bhu');openPaper(minor,unit)},{minor,unit});await mp.locator('#copyNoteBtn').waitFor({state:'attached'});
 const md=mp.locator('.pw-reader-utilities');if((await md.getAttribute('open'))===null)await md.locator('summary').click();
 await mp.getByText('Revision summary unavailable. Reconnect or retry.',{exact:true}).waitFor();assert.ok(await mp.locator('#copyNoteBtn').isDisabled());assert.ok(await mp.locator('#printNoteBtn').isDisabled());
 minorBlocked=false;await mp.getByRole('button',{name:'Retry revision summary',exact:true}).click();await ok(mp);
 await mp.locator('#copyNoteBtn').click();assert.ok((await mp.evaluate(()=>window.__copy.at(-1))).includes('EXAM BLUEPRINT:\n'+minorExpected));await mp.locator('#printNoteBtn').click();assert.equal(await mp.evaluate(()=>window.__print),1);
 assert.equal(await mp.evaluate(({minor,major,unit})=>[state.openPaperCode,pwReaderPaper(minor).units[unit].examBlueprint,Object.hasOwn(pwReaderPaper(major).units[unit],'examBlueprint')],{minor,major,unit}).then(a=>JSON.stringify(a)),JSON.stringify([minor,minorExpected,false]));
 assert.ok((await mp.evaluate(minor=>pwPaperOfflinePaths(minor),minor)).includes(minorRel));assert.equal(minorRequests,2);await mc.close();
 const oc=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'allow',reducedMotion:'reduce'}),op=await oc.newPage();await init(op);await op.goto(origin);await op.locator('#pwHomeCalendar').waitFor();await op.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:45000});
 await op.evaluate(({minor,unit})=>{activateCampusFromPicker('bhu');openPaper(minor,unit)},{minor,unit});await op.locator('#copyNoteBtn').waitFor({state:'attached'});await ok(op);
 await op.locator('[data-pw-download-paper]').click();await op.waitForFunction(()=>document.querySelector('[data-pw-download-paper]')?.textContent.includes('Offline ready'),null,{timeout:45000});
 assert.ok(await op.evaluate(async code=>pwOfflinePaperReady(code),minor));assert.ok(await op.evaluate(async rel=>!!await (await caches.open('political-world-readings-v1')).match(new URL(rel,location.href)),minorRel));
 await oc.close();console.log('PASS actual BHU minor fail/retry, exact summary copy/print, preserved canonical, saved offline group and native companion paths');
 // GU Minor-specific inline outlines must never hydrate a mismatched old canonical summary.
 const guPapers=parse('GU_PAPERS');
 for(const [minor,major] of [['POL4400504MN','POL040204'],['GU26::POL4600804MN','POL040304'],['POL4400604MN','POL040404']]){
  const paper=guPapers.find(p=>p.code===minor),expected=paper.units.map(u=>u.examBlueprint);
  const gc=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'allow',reducedMotion:'reduce'}),gp=await gc.newPage();await init(gp);await gp.goto(origin);await gp.locator('#pwHomeCalendar').waitFor();await gp.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:45000});
  const openUnit=async unit=>{await gp.evaluate(({minor,unit})=>{activateCampusFromPicker('gu');openPaper(minor,unit)},{minor,unit});await gp.locator('#copyNoteBtn').waitFor({state:'attached'});const gd=gp.locator('.pw-reader-utilities');if((await gd.getAttribute('open'))===null)await gd.locator('summary').click();await ok(gp)};
  const checkSummary=async unit=>{await openUnit(unit);assert.equal(await gp.getByRole('button',{name:'Retry revision summary',exact:true}).count(),0);await gp.locator('#copyNoteBtn').click();const content=await gp.evaluate(()=>window.__copy.at(-1));assert.ok(content.includes('EXAM BLUEPRINT:\n'+expected[unit]));await gp.locator('#printNoteBtn').click();assert.equal(await gp.evaluate(({minor,major,unit})=>{const p=pwReaderPaper(minor),m=pwReaderPaper(major);return !pwBlueprintNeeded(p,unit)&&pwBlueprintNeeded(m,unit)&&state.openPaperCode===minor},{minor,major,unit}),true)};
  await capture(gp);for(let i=0;i<4;i++)await checkSummary(i);assert.equal(await gp.evaluate(()=>window.__copy.length),4);assert.equal(await gp.evaluate(()=>window.__print),4);
  await gp.locator('[data-pw-download-paper]').click();await gp.waitForFunction(()=>document.querySelector('[data-pw-download-paper]')?.textContent.includes('Offline ready'),null,{timeout:45000});assert.ok(await gp.evaluate(async code=>pwOfflinePaperReady(code),minor));
  await gc.setOffline(true);await gp.reload();await gp.locator('#copyNoteBtn').waitFor({state:'attached'});await capture(gp);for(let i=0;i<4;i++)await checkSummary(i);assert.equal(await gp.evaluate(()=>window.__copy.length),4);assert.equal(await gp.evaluate(()=>window.__print),4);
  await gc.close();console.log('PASS actual GU inline minor summary, four units each online/offline, distinct canonical '+minor);
 }


}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
