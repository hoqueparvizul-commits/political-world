'use strict';
// Actual source screenshots; synthetic state only, no auth or student data.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const base=process.argv[2]||'http://localhost:8765',out=process.argv[3]||'pw-draft/glass';
(async()=>{
 fs.mkdirSync(out,{recursive:true});const browser=await chromium.launch({headless:true});
 try{
  for(const width of [360,390,768,1366])for(const darkMode of [false,true]){
   const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});
   await c.addInitScript(({darkMode})=>{localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('political_world_pw_v6',JSON.stringify({darkMode}));},{darkMode});
   const external=[],lazy=[],errors=[];await c.route('**/*',r=>{let u=r.request().url();if(u.includes('/auth/account.mjs')||u.includes('/firebasejs/'))lazy.push(u);if(u.startsWith(base+'/'))return r.continue();external.push(u);return r.abort();});
   const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
   const name=width+'-'+(darkMode?'dark':'light');
   const shot=async tag=>{assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No horizontal overflow '+tag);await p.screenshot({path:path.join(out,name+'-'+tag+'.png')});};
   const nav=k=>p.locator((width<768?'#sidebarMobileNav ':'#leftRail ')+'[data-nav="'+k+'"]');
   await p.goto(base+'/#/home');await p.locator('#pwHomeCalendar').waitFor();
   const colors=await p.evaluate(()=>{const s=getComputedStyle(document.documentElement);return ['--pw-canvas','--pw-panel','--pw-ink','--pw-accent','--pw-accent-soft'].map(k=>s.getPropertyValue(k).trim());});
   assert.deepEqual(colors,darkMode?['#171717','#191919','#f4f4f5','#63a2ff','#102c53']:['#f6f7f9','#fff','#191b20','#1768ce','#e6f0ff']);
   assert(await p.locator('.pw-home-calendar').evaluate(e=>getComputedStyle(e).boxShadow!=='none'),'Calendar material has surface elevation');
   await shot('home');
   await p.locator('#pwNoticeToggle').click();await p.locator('#pwNoticeDialog').waitFor();await p.locator('#pwNoticeDialog #pwNoticeCampus').filter({hasText:'Gauhati University (GU)'}).waitFor();await shot('notices');await p.locator('#pwNoticeClose').click();
   await p.locator('#pwSearchToggle').click();await p.locator('#globalSearch').waitFor();await shot('search');await p.keyboard.press('Escape');
   await nav('syllabus').click();await p.locator('#pwNotesSemester').selectOption('all');await p.locator('#pwLearnPaperSearch').fill('POL4100104MJ');await p.locator('.pw-notes-card:visible').waitFor();await p.waitForFunction(()=>document.querySelector('#pwLearnPaperCount')?.textContent==='1 paper');assert.equal(await p.locator('.pw-notes-card:visible').count(),1);await shot('learn');
   await p.locator('.pw-notes-card:visible .pw-notes-unit-list summary').click();await p.locator('.pw-notes-card:visible [data-open-learn-unit="1"]').click();
   await p.locator('[data-ui="1"][aria-pressed=true]').waitFor();await p.locator('[data-ui="0"]').click();await p.locator('[data-open-topic]').first().click();await p.locator('.pw-printed-outline').waitFor();await p.locator('.unit-note-reading').filter({hasText:'Why the Definition of Politics Matters'}).waitFor();assert((await p.locator('.unit-note-reading').innerText()).includes('Why the Definition of Politics Matters'));
   await shot('reader');
   await p.goto(base+'/#/gu-exam');await p.locator('.gu-exam .gx-card').first().waitFor();await shot('practice');
   await p.goto(base+'/#/home');await p.locator('#pwToolsShortcut').click();await p.locator('[data-pw-account-entry]').waitFor();await shot('settings');
   assert(lazy.some(u=>u.includes('/auth/account.mjs')),'Required account module runs at startup');assert(!lazy.some(u=>u.includes('firebase-firestore.js')),'No Firestore without explicit sync consent');assert(!errors.length,errors.join('\n'));
   await c.close();
  }
  console.log('PASS: 8 actual theme/width cases with same palette, material calendar, Home/notices/search/Learn/reader/GU practice/settings routes and screenshots; no eager Firestore');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
