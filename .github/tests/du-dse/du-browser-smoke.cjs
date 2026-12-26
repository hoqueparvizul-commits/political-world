'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]),courses=JSON.parse(fs.readFileSync(path.join(__dirname,'routes.json'),'utf8'));
let requests=[];const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://local').pathname.slice(1)||'index.html',p=path.resolve(root,n);requests.push(n);try{assert(p.startsWith(root+'/'));const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.mjs':'text/javascript'}[path.extname(p)]||'application/octet-stream';res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'});res.end(fs.readFileSync(p))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const browser=await chromium.launch({headless:true}),origin='http://localhost:'+server.address().port+'/';try{
 for(const width of [390,820,1366]){const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'}),page=await c.newPage();await c.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());await page.addInitScript(()=>{localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes')});requests=[];await page.goto(origin);await page.locator('#pwHomeCalendar').waitFor();assert(!courses.some(x=>requests.includes(x.chunk)),'DU chunks remain lazy on Home');
 for(const e of courses){
  await page.evaluate(({code})=>{activateCampusFromPicker('du');openPaper(code,0)},{code:e.code});
  assert.deepEqual(await page.evaluate(code=>{const p=getPaperByCode(code);return[p.title,p.sem,p.credits,p.subtitle,p.officialSyllabus]},e.code),[e.title,e.sem,e.credits,e.subtitle,e.source]);
  assert.equal(await page.locator('.pw-reader-paper-head').getByRole('link',{name:'Official DU syllabus',exact:true}).getAttribute('href'),e.source);
  for(let u=0;u<(width===390?e.units.length:1);u++){
   const unit=e.units[u];await page.locator('[data-ui="'+u+'"]').click();const topics=page.locator('nav[aria-label="Topics in this unit"] [data-open-topic]');await topics.last().waitFor();assert.equal(await topics.count(),unit.topics.length);
   for(let t=0;t<(width===390?unit.topics.length:1);t++){
    await topics.nth(t).click();const reading=page.locator('.unit-note-reading');await reading.getByText(unit.headings[t],{exact:true}).first().waitFor();await page.locator('[data-unit-copy]').waitFor({state:'attached'});await page.locator('.unit-note-reading').waitFor({state:'visible'});assert.equal(await page.locator('#single-topic-title').innerText(),unit.topics[t]);assert((await reading.innerText()).length>500);assert.equal(await page.evaluate(()=>state.openPaperCode),e.code);await page.locator('[data-topic-back]').first().click();await topics.nth(t).waitFor();
   }
  }
  assert(requests.includes(e.chunk),'Native reader chunk loaded for '+e.code);
 }
 assert.equal(await page.evaluate(()=>getPaperByCode('DU::DSC-16').subtitle.includes('2322103601')),true);await c.close();console.log('PASS DU DSE6–9 native course identities, sources, topic counts and exact headings, '+width);
 }
 }finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
