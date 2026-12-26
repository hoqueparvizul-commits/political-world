'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]),r=JSON.parse(fs.readFileSync(path.join(__dirname,'exact-crosswalk-ledger.json'),'utf8'));
const server=http.createServer((req,res)=>{const n=new URL(req.url,'http://local').pathname.slice(1)||'index.html',p=path.resolve(root,n);try{assert.ok(p.startsWith(root+'/'));const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'}[path.extname(p)]||'application/octet-stream';res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'});res.end(fs.readFileSync(p))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const browser=await chromium.launch({headless:true}),origin='http://localhost:'+server.address().port+'/';try{
 for(const width of [390,820,1366]){const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'}),page=await c.newPage();await page.addInitScript(()=>{localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes')});await page.goto(origin);await page.locator('#pwHomeCalendar').waitFor();
 for(const e of r){
  const saved={campus:'gu',code:e.code,unitIdx:e.unitIdx,title:e.oldLabel,resource:0},key=JSON.stringify(['gu',e.code,e.unitIdx,e.oldLabel,0]);assert.equal(await page.evaluate(l=>pwSavedTopicId(l),saved),key);
  await page.evaluate(e=>{activateCampusFromPicker('gu');openNamedTopic(e.code,e.unitIdx,e.newLabel)},e);await page.locator('#single-topic-title').waitFor();await page.locator('[data-unit-copy]').waitFor({state:'attached'});await page.locator('.unit-note-reading').waitFor({state:'visible'});assert.equal(await page.locator('#single-topic-title').innerText(),e.stableGroupTitle);const original=await page.locator('.unit-note-reading').innerText();assert(original.length>800);
  assert.equal(await page.evaluate(e=>state.lastReadByPaper[e.code].title,e),e.stableGroupTitle);
  await page.evaluate(saved=>pwOpenSavedLocation(saved),saved);await page.locator('[data-unit-copy]').waitFor({state:'attached'});await page.locator('.unit-note-reading').waitFor({state:'visible'});assert.equal(await page.locator('#single-topic-title').innerText(),e.stableGroupTitle);assert.equal(await page.locator('.unit-note-reading').innerText(),original);assert.equal(await page.evaluate(l=>pwSavedTopicId(l),saved),key);
  assert.equal(await page.evaluate(e=>getPaperByCode(e.code).units[e.unitIdx].topics[e.topicIdx],e),e.newLabel);
 }
 await c.close();console.log('PASS all 21 corrected official labels and historical saved-title routes same native grouped body, width '+width);
 }
 }finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
