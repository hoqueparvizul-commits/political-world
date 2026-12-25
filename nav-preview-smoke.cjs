'use strict';
// Standalone, additive preview. Run only after baseline & candidate directories exist.
// node nav-preview-smoke.cjs /path/fresh-main /path/prototype /path/output
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const [before,after,output]=process.argv.slice(2).map(p=>path.resolve(p));
assert(before&&after&&output&&before!==after);
const mime={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.mjs':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.json':'application/json;charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const expected=['study','syllabus','library','tests','upsc'];
const host=async root=>{const server=http.createServer((req,res)=>{const rel=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',p=path.resolve(root,rel);if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(0,'127.0.0.1',r));return{server,url:'http://127.0.0.1:'+server.address().port};};
const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
(async()=>{
 fs.mkdirSync(output,{recursive:true});const a=await host(before),b=await host(after);const browser=await chromium.launch({headless:true});
 try{
 for(const width of (process.env.PW_NAV_WIDTHS||'390,820').split(',').map(Number))for(const darkMode of [false,true]){
  const snaps=[];
  for(const [label,{url}] of [['before',a],['after',b]]){
   const c=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
   await c.route('**/*',r=>r.request().url().startsWith(url+'/')?r.continue():r.abort());
   await c.addInitScript(({darkMode})=>{if(location.origin==='null')return;localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('pw-christmas-flyover-2026-fullscreen','yes');localStorage.setItem('political_world_pw_v6',JSON.stringify({darkMode}));},{darkMode});
   const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url+'/#/home');await p.locator('#pwHomeCalendar').waitFor();
   const rail=p.locator('#leftRail'),nav=p.locator('#sidebarMobileNav');assert.deepEqual(await nav.locator('button').evaluateAll(es=>es.map(e=>e.dataset.nav)),expected);
   const name=label+'-'+width+'-'+(darkMode?'dark':'light');
   const colors=await p.evaluate(()=>{const s=getComputedStyle(document.documentElement);return ['--pw-accent','--pw-accent-soft','--pw-secondary','--pw-panel','--pw-rail','--pw-stroke'].map(k=>s.getPropertyValue(k).trim());});
   await p.screenshot({path:path.join(output,name+'-home.png')});
   const state={colors,rail:await rail.evaluate(rect)};
   if(width<768){
    assert(await nav.isVisible());const n=await nav.evaluate(rect);assert(n.left>=0&&n.right<=width&&n.bottom<=900&&n.height>=48);state.nav=n;
    const labels=await nav.locator('button').allTextContents();assert.deepEqual(labels.map(t=>t.trim()),['Home','Learn','Library','PYQs','PSIR']);
    const buttons=await nav.locator('button').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return {w:r.width,h:r.height,left:r.left,right:r.right};}));
    assert(buttons.every(x=>x.w>=44&&x.h>=44));for(let i=1;i<buttons.length;i++)assert(buttons[i-1].right<=buttons[i].left+1);
    if(label==='after'){assert(n.left>=6&&n.right<=width-6&&n.bottom<=894,'Floating bar clear of edges');assert(n.height<=76,'Compact bar');assert.equal(await nav.evaluate(e=>getComputedStyle(e,'::before').transitionDuration),'0s','Reduced motion disables active pill transition');}
    await p.screenshot({path:path.join(output,name+'-bottom.png'),clip:{x:0,y:700,width,height:200}});
    const tap=k=>nav.locator('[data-nav="'+k+'"]');
    const pill=async i=>{if(label==='after')assert.equal(await nav.evaluate(e=>getComputedStyle(e).getPropertyValue('--pw-liquid-index').trim()),String(i));};
    assert.equal(await tap('study').getAttribute('aria-current'),'page');await pill(0);
    await tap('syllabus').click();await p.waitForFunction(()=>location.hash.startsWith('#/notes')||location.hash.startsWith('#/catalog')||location.hash.startsWith('#/gu-syllabus'));assert.equal(await tap('syllabus').getAttribute('aria-current'),'page');await pill(1);
    await tap('study').click();await p.waitForFunction(()=>location.hash==='#/home');
    const lib=tap('library'),island=p.locator('#pwLibraryIsland');await lib.click();await island.waitFor();assert.equal(await lib.getAttribute('aria-expanded'),'true');await pill(2);
    const lr=await island.evaluate(rect),nr=await nav.evaluate(rect);assert(Math.abs(lr.left-(width-lr.right))<=2,'Popup centered');assert(lr.bottom<nr.top,'Popup does not overlap bottom bar');
    await p.screenshot({path:path.join(output,name+'-library.png'),clip:{x:0,y:650,width,height:250}});
    await p.keyboard.press('Escape');assert.equal(await island.isVisible(),false);assert.equal(await p.evaluate(()=>document.activeElement.dataset.nav),'library');assert.equal(await lib.getAttribute('aria-expanded'),'false');await pill(0);
    await lib.click();await island.locator('[data-library-go="timeline"]').click();await p.waitForFunction(()=>location.hash==='#/timeline');assert.equal(await lib.getAttribute('aria-current'),'page');await pill(2);
    await tap('tests').click();await p.waitForFunction(()=>location.hash.startsWith('#/pyq'));assert.equal(await tap('tests').getAttribute('aria-current'),'page');await pill(3);
    await tap('upsc').click();await p.waitForFunction(()=>location.hash.startsWith('#/psir/'));assert.equal(await tap('upsc').getAttribute('aria-current'),'page');await pill(4);
    await p.goBack();await p.waitForFunction(()=>location.hash.startsWith('#/pyq'));await p.goForward();await p.waitForFunction(()=>location.hash.startsWith('#/psir/'));
    await tap('study').click();await p.waitForFunction(()=>location.hash==='#/home');
    if(label==='after'){await p.emulateMedia({reducedMotion:'no-preference'});assert(await nav.evaluate(e=>parseFloat(getComputedStyle(e,'::before').transitionDuration)>0),'Active pill animates when allowed');}
   }else{
    assert.equal(await nav.isVisible(),false);assert(await rail.isVisible());state.railButtons=await rail.locator('.rail-btn[data-nav]').evaluateAll(es=>es.map(e=>e.dataset.nav));assert.deepEqual(state.railButtons,['study','syllabus','tests','timeline','upsc','library']);
   }
   assert.deepEqual(errors,[]);snaps.push(state);await c.close();
  }
  assert.deepEqual(snaps[0].colors,snaps[1].colors,'Exact original palette');if(width>=768)assert.deepEqual(snaps[0],snaps[1],'Desktop sidebar geometry and routes unchanged');
  console.log('PASS comparison',width,darkMode?'dark':'light');
 }
 }finally{await browser.close();a.server.close();b.server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
