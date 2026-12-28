'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:8765',sdk='https://www.gstatic.com/firebasejs/13.5.1/';
const app="const apps=[];export const getApps=()=>apps;export const initializeApp=(options,name)=>{const a={name,options};apps.push(a);return a;};";
const auth=`let cb,auth;const key='test-only-sdk-persistence';const user={uid:'synthetic-reopen',emailVerified:true,isAnonymous:false,providerData:[{providerId:'google.com'}],displayName:'Synthetic',email:'synthetic@example.invalid'};
export const indexedDBLocalPersistence={type:'LOCAL'},browserLocalPersistence={type:'LOCAL'},browserPopupRedirectResolver={};export function initializeAuth(a,d){if(d.persistence[0]!==indexedDBLocalPersistence||d.persistence[1]!==browserLocalPersistence||d.persistence.length!==2)throw Error('Expected durable persistence');let resolve;const ready=new Promise(r=>resolve=r);auth={currentUser:null,authStateReady:()=>ready};setTimeout(()=>{auth.currentUser=localStorage.getItem(key)?user:null;resolve()},700);return auth;}
export const getAuth=()=>auth;export const setPersistence=()=>{throw Error('Do not rewrite persistence')};export class GoogleAuthProvider{setCustomParameters(){}};
export function onIdTokenChanged(a,f){cb=f;queueMicrotask(()=>f(auth.currentUser));return()=>{cb=null};}
export const reload=async()=>{};export const getIdTokenResult=async u=>({signInProvider:'google.com',claims:{email_verified:true,sub:u.uid},expirationTime:new Date(Date.now()+3600000).toISOString()});
export async function signInWithPopup(){window.__popups=(window.__popups||0)+1;localStorage.setItem(key,'synthetic');auth.currentUser=user;cb(user);}export async function signOut(){localStorage.removeItem(key);auth.currentUser=null;cb(null);}`;
(async()=>{const browser=await chromium.launch({headless:true});try{for(const width of [360,390,820,1366]){
 let ctx=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];
 const routes=c=>c.route('**/*',r=>{const u=r.request().url();if(u.startsWith(sdk)){let name=u.slice(sdk.length);return ['firebase-app.js','firebase-auth.js'].includes(name)?r.fulfill({contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:name==='firebase-app.js'?app:auth}):r.abort()}return u.startsWith(base+'/')?r.continue():r.abort()});
 await routes(ctx);await ctx.addInitScript(()=>{if(location.origin==='null')return;localStorage.setItem('political_world_welcome_seen_v1','yes');});
 let p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(base+'/?account=1',{waitUntil:'domcontentloaded'});const d=p.locator('#pwAccountDialog');
 await p.locator('#pwAccountLoading').waitFor({state:'visible'});assert.equal(await d.isVisible(),false);assert(await p.locator('#appRoot').evaluate(e=>e.inert));
 await d.waitFor({state:'visible'});await d.getByRole('button',{name:'Sign in with Google'}).click();await p.waitForFunction(()=>!document.documentElement.classList.contains('pw-auth-locked'));assert.equal(await d.isVisible(),false);assert.equal(await p.evaluate(()=>window.__popups),1);
 const persisted=await ctx.storageState();await ctx.close();ctx=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce',storageState:persisted});await routes(ctx);p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'/?account=1',{waitUntil:'domcontentloaded'});await p.locator('#pwAccountLoading').waitFor({state:'visible'});assert.equal(await p.locator('#pwAccountDialog').isVisible(),false,'No login page on saved session restore');
 await p.waitForFunction(()=>!document.documentElement.classList.contains('pw-auth-locked'));assert.equal(await p.locator('#pwAccountDialog').isVisible(),false);assert.equal(await p.evaluate(()=>window.__popups||0),0);assert.equal(new URL(p.url()).searchParams.has('account'),false);
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>!document.documentElement.classList.contains('pw-auth-locked'));assert.equal(await p.locator('#pwAccountDialog').isVisible(),false);assert.equal(await p.evaluate(()=>window.__popups||0),0);
 // The external GU8 note expansion inserted sixteen internal PDF segments. The
 // repaired original section anchors must render all three correct readers.
 if(width===390||width===1366){
  await p.evaluate(()=>openPaper('POL080104',0));await p.locator('.pw-reader-paper-head').waitFor();
  const index=p.locator('[data-open-topic]').filter({hasText:'Context of Machiavelli'});await index.waitFor();await index.click();
  await p.locator('#single-topic-title').waitFor();assert.equal(await p.locator('#single-topic-title').innerText(),'Context of Machiavelli');
  await p.waitForFunction(()=>document.querySelector('.unit-note-reading')?.innerText.length>12000);
  assert.equal(await p.evaluate(async()=>{const doc=SEM7_P1_DOCS.find(d=>d.id==='gu26_p173_u1'),pages=await loadSem7DocPages(doc.id);return [pages.length,...doc.sections.map(s=>stitchPagesToContinuousText(pages.slice(s.start-1,s.end)).split(/\s+/).length)].join(',')}),'56,4353,4314,3517');
  await p.locator('[data-topic-next="2"]').click();await p.waitForFunction(()=>document.querySelector('#single-topic-title')?.textContent==='Machiavelli: virtù, statecraft and republicanism');await p.waitForFunction(()=>document.querySelector('.unit-note-reading')?.innerText.length>9000);
  await p.evaluate(()=>{state.activeNav='study';state.openPaperCode=null;renderAll()});await p.locator('#pwHomeCalendar').waitFor();
 }
 await p.locator('#pwToolsShortcut').click();await p.locator('[data-pw-account-entry] button').click();await p.getByRole('button',{name:'Sign out'}).click();await p.locator('#pwAccountDialog').waitFor({state:'visible'});await p.locator('#pwAccountDialog').getByRole('button',{name:'Sign in with Google'}).waitFor();assert(await p.locator('#appRoot').evaluate(e=>e.inert));
 await p.reload();await p.locator('#pwAccountDialog').waitFor({state:'visible'});assert(await p.locator('#appRoot').evaluate(e=>e.inert));assert.equal(await p.evaluate(()=>window.__popups||0),0);assert.deepEqual(errors,[]);await ctx.close();console.log('PASS '+width+'px first signup gate, durable close/reopen/reload, no login flash, explicit logout and reopen relocked, synthetic only');
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
