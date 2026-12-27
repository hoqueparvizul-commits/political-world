'use strict';
// Real Chromium against disposable HTTP fixture; existing CI synthetic adapter only.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.'),courses=JSON.parse(fs.readFileSync(path.join(__dirname,'routes.json'),'utf8')),shared=courses.filter(x=>x.availableSemesters.length===2);
assert.equal(courses.length,28);assert.equal(shared.length,15);
let requests=[];const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://local').pathname.slice(1)||'index.html',p=path.resolve(root,n);requests.push(n);try{assert(p.startsWith(root+'/'));const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.mjs':'text/javascript'}[path.extname(p)]||'application/octet-stream';res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'});res.end(fs.readFileSync(p))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const origin='http://localhost:'+server.address().port+'/',launch={headless:true};if(process.env.PW_CHROMIUM_EXECUTABLE)launch.executablePath=process.env.PW_CHROMIUM_EXECUTABLE;const browser=await chromium.launch(launch);let checked=0,sharedCases=0;
try{
 for(const width of [390,820,1366]){
  const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'}),page=await c.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));await c.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());await page.addInitScript(()=>{localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes')});
  requests=[];await page.goto(origin);await page.locator('#pwHomeCalendar').waitFor();assert(!courses.some(x=>requests.includes(x.chunk)),'New academic chunks stay lazy on Home');
  async function list(sem='all'){
   await page.evaluate(()=>{activateCampusFromPicker('du');state.activeNav='syllabus';state.openPaperCode=null;state.selectedSem='all';renderAll()});
   await page.locator('#pwNotesSemester').waitFor();await page.locator('#pwNotesSemester').selectOption(String(sem));await page.waitForFunction(v=>String(state.selectedSem)===String(v),sem);
  }
  await list('all');const cards=page.locator('[data-op]');assert.equal(await cards.count(),52);assert.equal(new Set(await cards.evaluateAll(ns=>ns.map(n=>n.dataset.op))).size,52);
  for(let sem=1;sem<=8;sem++){
   await page.locator('#pwNotesSemester').selectOption(String(sem));const expected=await page.evaluate(s=>OTHER_UNIV_PAPERS.du.filter(p=>p.availableSemesters?.includes(s)||p.sem===s).map(p=>p.code),sem);assert.deepEqual(await page.locator('[data-op]').evaluateAll(ns=>ns.map(n=>n.dataset.op)),expected);
   for(const e of shared)assert.equal(await page.locator('[data-op="'+e.code+'"]').count(),e.availableSemesters.includes(sem)?1:0);
  }
  await page.locator('#pwLearnPaperSearch').fill('Introduction to the Indian Constitution');assert.equal(await page.locator('[data-op="DU::GE-2"]').count(),1);assert(await page.locator('[data-op="DU::GE-2"]').isVisible());await page.locator('#pwLearnPaperSearch').fill('no matching syllabus phrase');assert(await page.locator('#pwLearnNoPapers').isVisible());await page.locator('#pwLearnPaperSearch').fill('');
  // Every new canonical paper route on phone. Tablet/desktop representative routes plus DSE11.
  const targets=width===390?courses:courses.filter(e=>['DU::GE-1','DU::GE-5','DU::DSE-11','DU::DSE-17'].includes(e.code));
  async function openTopic(e,sem){
   await list(sem);const button=page.locator('[data-op="'+e.code+'"]');assert.equal(await button.count(),1);await button.click();
   await page.locator('.pw-reader-paper-head').waitFor();assert.deepEqual(await page.evaluate(code=>{const p=getPaperByCode(code);return[p.title,p.sem,p.upc,p.officialSyllabus]},e.code),[e.title,e.sem,e.upc,e.source]);
   assert(await page.locator('.pw-reader-paper-head a').evaluateAll((nodes,url)=>nodes.some(n=>n.getAttribute('href')===url),e.source),'Exact official syllabus URL for '+e.code);
   await page.locator('[data-ui="0"]').click();const topic=page.locator('nav[aria-label="Topics in this unit"] [data-open-topic]').first();await topic.waitFor();await topic.click();const reading=page.locator('.unit-note-reading');await reading.waitFor();await page.locator('[data-unit-copy]').waitFor({state:'attached'});await page.waitForFunction(()=>document.querySelector('.unit-note-reading')?.innerText.length>500);
   assert.equal(await page.locator('#single-topic-title').innerText(),e.firstTopic);assert.equal(await page.evaluate(()=>state.openPaperCode),e.code);assert.equal(await page.evaluate(()=>String(state.selectedSem)),String(sem));assert(requests.includes(e.chunk),'Native reader fetched exact chunk '+e.chunk);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(e.availableSemesters.length>1){await page.waitForFunction(({code,sem})=>decodeURIComponent(location.hash).startsWith('#/topic/'+code+'/0/0/sem/'+sem),{code:e.code,sem});const url=page.url();
    if(e.code==='DU::DSE-11'&&width===390){await page.reload();await page.locator('.unit-note-reading').waitFor();await page.waitForFunction(()=>document.querySelector('.unit-note-reading')?.innerText.length>500);assert.equal(await page.evaluate(()=>String(state.selectedSem)),String(sem));assert.equal(await page.locator('#single-topic-title').innerText(),e.firstTopic);assert.equal(page.url(),url);}
   }
   await page.locator('[data-topic-back]').first().click();await page.locator('#backToSymBtn').click();await page.locator('#pwNotesSemester').waitFor();assert.equal(await page.locator('#pwNotesSemester').inputValue(),String(sem));assert(await page.locator('[data-op="'+e.code+'"]').isVisible());
  }
  for(const e of targets){await openTopic(e,e.sem);checked++}
  if(width===390)for(const e of shared)for(const sem of e.availableSemesters){await openTopic(e,sem);sharedCases++}
  assert(!errors.length,errors.join('\n'));await c.close();console.log('PASS shared semester list/search and actual reader route at '+width);
 }
 assert.equal(checked,36);assert.equal(sharedCases,30);console.log('PASS 28 unique phone reader routes, 30 shared course/semester reader routes, 8 representative wider routes; DSE11 reload VI/VII; no actual user data');
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
