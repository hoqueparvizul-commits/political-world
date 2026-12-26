'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname),dir='data/mcq/gu-practice/',read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const core=fs.readFileSync(path.join(root,'app-core-v65.js'),'utf8'),papers=JSON.parse(core.split('const GU_PAPERS = ')[1].split(';\n')[0]),raw=read(dir+'manifest.json');
const type={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon'};
let failCatalogue=false,offline=false;const log=[];
const server=http.createServer((req,res)=>{
 if(offline){req.socket.destroy();return;}
 const rel=new URL(req.url,'http://127.0.0.1').pathname.replace(/^\//,'')||'index.html';log.push(rel);
 if(failCatalogue&&rel===dir+'manifest.json'){res.writeHead(503);res.end('unavailable');return;}
 const f=path.resolve(root,rel);if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'Content-Type':type[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f));
});
const choose=(p,k,v)=>p.locator('[data-gx-field="'+k+'"]').selectOption(String(v));
const btn=(p,k)=>p.locator('[data-gx="'+k+'"]');
const normalized=s=>s.replace(/\s+/g,' ').trim();
const oldTabs=async p=>{for(const id of ['quiz','pyqs','mock','writing','analytics'])assert(await p.locator('#pwPracticeTab-'+id).isVisible(),'Preserve legacy '+id);};
const saved=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('pwGuExamAttemptV1')));
const pdfText=async p=>normalized(execFileSync('pdftotext',['-','-'],{input:await p.pdf({format:'A4',preferCSSPageSize:true}),encoding:'utf8'}));
(async()=>{
 const mod=await import(pathToFileURL(path.join(root,dir,'ui.mjs')).href),catalog=mod.validateIndex(raw,papers);
 assert.equal(catalog.entries.length,4401);assert.equal(raw.mcq.length,4001);assert.equal(raw.writtenIndex.length,400);
 assert.equal(raw.mcq.filter(e=>e.sem===7).length,501,'Preserve exact GU7 MCQ inventory');
 assert.equal(raw.writtenIndex.filter(e=>e.sem===7).length,400,'Preserve exact GU7 written inventory');
 for(const sem of [1,2,3,4,5,6,8])assert.equal(raw.mcq.filter(e=>e.sem===sem).length,500,'Exact semester '+sem+' practice inventory');
 const filters={sem:'7',paper:'POL070104',unit:'0',topic:'2',kind:'mixed',marks:'all'};
 const pool=mod.selectPool(catalog.entries,filters),entries=mod.choose(pool,pool.length,'ordered');
 const items=await mod.loadSelected(entries,catalog,async f=>({ok:true,json:async()=>read(f)}));
 const mcq=items.find(q=>q.kind==='mcq'),written=items.filter(q=>q.kind==='written'),wi=items.indexOf(written[0]);
 assert(mcq&&written.length>=8);assert.equal(items[0].kind,'written'); // stable guw IDs precede mcq IDs
 const mi=items.indexOf(mcq);for(const m of [1,2,5,10])assert(written.some(q=>q.marks===m));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://localhost:'+server.address().port;
 const launch={headless:true};if(process.env.PW_CHROMIUM)launch.executablePath=process.env.PW_CHROMIUM;
 const browser=await chromium.launch(launch);
 const context=async (width,workers='block')=>{const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:workers,reducedMotion:'reduce'});await c.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());await c.addInitScript(()=>{window.print=()=>{};if(location.origin==='null')return;localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes');});return c;};
 const configure=async p=>{await p.locator('[data-gx-field="sem"]').waitFor();for(const [k,v] of Object.entries(filters))await choose(p,k,v);await choose(p,'order','ordered');assert.match(await p.locator('[data-gx-available]').innerText(),new RegExp('^'+pool.length+' available'));await choose(p,'marks',10);assert.match(await p.locator('[data-gx-available]').innerText(),new RegExp('^'+mod.selectPool(catalog.entries,{...filters,marks:'10'}).length+' available'));await choose(p,'marks','all');await p.locator('[data-gx-field="count"]').fill(String(pool.length));await p.locator('[data-gx-field="count"]').press('Tab');};
 const start=async p=>{await btn(p,'start').click();await p.locator('[data-gx-question]').waitFor();assert.deepEqual((await saved(p)).items.map(q=>q.id),items.map(q=>q.id));};
 const popup=async(p,k)=>{const [pop]=await Promise.all([p.waitForEvent('popup'),btn(p,k).click()]);await pop.locator('h1').waitFor();assert(await pop.getByRole('button',{name:'Print / Save as PDF'}).isVisible());return pop;};
 const noKey=t=>{assert(!t.includes('Correct option:'));assert(!t.includes('Model answer:'));assert(!t.includes('Explanation / marking guidance:'));for(const q of written){if(q.answer.length>80)assert(!normalized(t).includes(normalized(q.answer)));}};
 try{
 for(const width of [360,390,820,1366]){
  const c=await context(width),p=await c.newPage(),errors=[];p.setDefaultTimeout(25000);p.on('pageerror',e=>errors.push(e.message));
  log.length=0;await p.goto(base+'/#/home');await p.locator('#pwHomeCalendar').waitFor();assert(!log.some(x=>x.startsWith(dir)),'No eager GU module/catalogue fetch on Home');assert.equal(await p.locator('#pwGuExamOpen').count(),0);
  await p.goto(base+'/#/mcq');await p.locator('#pwGuExamOpen').waitFor();await oldTabs(p);
  log.length=0;await p.locator('#pwGuExamOpen').click();
  await p.locator('[data-gx-field="sem"]').waitFor();
  for(const sem of [1,2,3,4,5,6,8]){
   await choose(p,'sem',sem);await choose(p,'kind','mcq');
   assert.match(await p.locator('[data-gx-available]').innerText(),/^500 available/,'Exact hosted semester '+sem+' count');
   assert.equal(await p.locator('[data-gx-field="count"]').getAttribute('max'),'500','Question count bound');
  }
  await configure(p);
  assert(!log.some(x=>x.startsWith(dir+'written-')),'No model or written file prefetched by filter counts');
  await start(p);assert.equal(await btn(p,'key').count(),0);noKey(await p.locator('.gu-exam').innerText());
  assert(await p.locator('.gu-exam').evaluate(e=>e.scrollWidth<=e.clientWidth+1),'GU practice has no horizontal overflow');
  const q=await popup(p,'print'),qText=await q.locator('body').innerText();noKey(qText);assert(qText.includes('on iPad'));assert.equal(await q.locator('article').count(),items.length);
  for(const x of items)assert(qText.includes(x.q));assert.equal(await q.locator('article ol').count(),items.length-written.length);
  if(width===390){const txt=await pdfText(q);noKey(txt);assert(txt.includes(normalized(items[0].q)));assert(txt.includes(normalized(items.at(-1).q)));assert(!txt.includes('Print / Save as PDF'),'Print control excluded from actual PDF');}
  await q.close();await choose(p,'jump',mi);await p.locator('input[name="gx-option"][value="'+mcq.ans+'"]').check();await btn(p,'flag').click();await choose(p,'jump',wi);await p.locator('[data-gx-write]').fill('learner response');await p.waitForFunction(()=>location.hash==='#/gu-exam');await p.reload();await p.locator('[data-gx-write]').waitFor();assert.equal(await p.locator('[data-gx-write]').inputValue(),'learner response');assert.equal((await saved(p)).answers[mcq.id],mcq.ans);assert((await saved(p)).flags[mcq.id]);
  await btn(p,'finish').click();assert.equal(await btn(p,'key').count(),0);await btn(p,'cancel').click();assert.equal(await p.locator('[data-gx-write]').inputValue(),'learner response');
  await btn(p,'finish').click();await btn(p,'submit').click();assert.match(await p.locator('.gu-exam').innerText(),new RegExp('MCQ score: 1 / '+(items.length-written.length)));assert.match(await p.locator('.gu-exam').innerText(),/not automatically graded/);
  for(const m of [1,2,5,10]){const x=written.find(q=>q.marks===m);await choose(p,'jump',items.indexOf(x));const t=await p.locator('.gu-exam').innerText();assert(t.includes(x.answer)&&t.includes(x.explanation));}
  const key=await popup(p,'key'),kt=await key.locator('body').innerText();assert(kt.includes('Correct option:'));assert(kt.includes(mcq.explanation));for(const x of written){assert(kt.includes(x.answer)&&kt.includes(x.explanation));}
  if(width===390){const txt=await pdfText(key);assert(txt.includes('Correct option:'));assert(txt.includes('Model answer:'));assert(txt.includes('Explanation / marking guidance:'));assert(txt.includes(normalized(written.find(q=>q.marks===10).answer).slice(0,90)));}
  await key.close();await btn(p,'exit').click();await p.locator('#pwGuExamOpen').waitFor();await oldTabs(p);assert.deepEqual(errors,[]);await c.close();console.log('PASS actual GU responsive selection/resume/print/review',width);
 }
 failCatalogue=true;let c=await context(390),p=await c.newPage();await p.goto(base+'/#/gu-exam');await btn(p,'retry').waitFor();assert.match(await p.locator('.gu-exam').innerText(),/unavailable/i);assert.equal(await btn(p,'start').count(),0);failCatalogue=false;await btn(p,'retry').click();await p.locator('[data-gx-field="sem"]').waitFor();await c.close();
 c=await context(390,'allow');p=await c.newPage();await p.goto(base+'/#/gu-exam');await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{timeout:45000});await p.reload();await configure(p);await start(p);await choose(p,'jump',wi);await p.locator('[data-gx-write]').fill('offline draft');
 await p.waitForFunction(async()=>{const c=await caches.open('political-world-readings-v1');return !!await c.match(new URL('./data/mcq/gu-practice/ui.mjs',location.href))&&!!await c.match(new URL('./data/mcq/gu-practice/manifest.json',location.href));});
 offline=true;await c.setOffline(true);await p.reload();await p.locator('[data-gx-write]').waitFor({timeout:30000});assert.equal(await p.locator('[data-gx-write]').inputValue(),'offline draft');await btn(p,'finish').click();await btn(p,'submit').click();await choose(p,'jump',wi);assert((await p.locator('.gu-exam').innerText()).includes(written[0].answer));await c.close();console.log('PASS real network failure and service-worker cached attempt resume');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
