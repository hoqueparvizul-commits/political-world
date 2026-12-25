'use strict';
// Existing local hosted CI app server. No user authentication or submission.
const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const base=process.argv[2]||'http://localhost:8765',out=process.argv[3]||'pw-account-preview';
(async()=>{
 const browser=await chromium.launch({headless:true});
 fs.mkdirSync(out,{recursive:true});
 try{
  for(const width of [360,390,768,1366])for(const darkMode of [false,true]){
   const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});
   await c.addInitScript(({darkMode})=>{if(location.origin==='null')return;localStorage.setItem('political_world_welcome_seen_v1','yes');localStorage.setItem('political_world_pw_v6',JSON.stringify({darkMode,progress:{'POL123-0':'read'},bookmarks:{'POL123-0':true},customNotes:{private:'synthetic'}}));},{darkMode});
   let sdk=0;const errors=[];await c.route('**/*',r=>{const u=r.request().url();if(u.includes('www.gstatic.com/firebasejs/')||u.includes('/auth/account.mjs'))sdk++;return u.startsWith(base+'/')?r.continue():r.abort();});
   const page=await c.newPage();page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+'/#/home');await page.locator('#pwHomeCalendar').waitFor();
   assert.equal(sdk,0,'No auth SDK while using app as guest');assert.equal(await page.locator('#pwAccountDialog').isVisible(),false,'Returning users bypass landing');
   await page.locator('#pwToolsShortcut').click();const entry=page.locator('[data-pw-account-entry] button');await entry.waitFor();assert.equal(sdk,0,'Settings does not load account module or SDK before Account open');
   const before=await page.evaluate(()=>localStorage.getItem('political_world_pw_v6'));await entry.click();
   const dialog=page.locator('#pwAccountDialog');await dialog.waitFor();assert.equal(await dialog.getAttribute('aria-labelledby'),'pwAccountHeading');
   assert(await dialog.locator('[aria-label="Sign in with Google"]').isDisabled());await page.waitForFunction(()=>document.querySelector('#pwAccountDialog .pw-account-status').textContent.includes('Google sign-in is unavailable right now'));
   const box=await dialog.boundingBox();assert(box.x>=0&&box.y>=0&&box.x+box.width<=width+1&&box.y+box.height<=901);assert(box.width>=width-1&&box.height>=899,'Dedicated full viewport landing');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await page.screenshot({path:path.join(out,`account-${width}-${darkMode?'dark':'light'}.png`)});
   await page.keyboard.press('Escape');assert.equal(await dialog.isVisible(),false);assert.equal(await entry.evaluate(e=>document.activeElement===e),true);
   await entry.click();await dialog.getByRole('button',{name:'Continue as guest'}).click();assert.equal(await dialog.isVisible(),false);
   assert.equal(await page.evaluate(()=>localStorage.getItem('political_world_pw_v6')),before,'Guest has no data changes');assert(!errors.length,errors.join('\n'));
   await c.close();
  }
  // Fresh launch must open exactly one dedicated account page, then remain guest on relaunch.
  for(const width of [390,768,1366]){
    const c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block'});
    await c.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
    const p=await c.newPage();await p.goto(base+'/');const d=p.locator('#pwAccountDialog');await d.waitFor();
    assert.equal(await p.locator('#pwWelcome').isVisible(),false,'No duplicate startup welcome');
    await p.screenshot({path:path.join(out,'fresh-account-'+width+'.png')});
    await d.getByRole('button',{name:'Continue as guest'}).click();await p.locator('#pwHomeCalendar').waitFor();
    assert.equal(await p.evaluate(()=>localStorage.getItem('pw_account_landing_seen_v1')),'yes');
    await p.reload();await p.locator('#pwHomeCalendar').waitFor();assert.equal(await d.isVisible(),false);
    await p.goto(base+'/?account=1');await d.waitFor();await d.getByRole('button',{name:'Continue as guest'}).click();await c.close();
  }
  // SDK/provider preparation, not sign-in: only signed-out Firebase bootstrap.
  const c=await browser.newContext({viewport:{width:390,height:900},serviceWorkers:'block'});
  await c.addInitScript(()=>localStorage.setItem('political_world_welcome_seen_v1','yes'));
  const page=await c.newPage();await page.goto(base+'/#/home');await page.locator('#pwHomeCalendar').waitFor();
  await page.locator('#pwToolsShortcut').click();await page.locator('[data-pw-account-entry] button').click();
  const google=page.locator('#pwAccountDialog .pw-account-google');
  await google.waitFor();await page.waitForFunction(()=>document.querySelector('#pwAccountDialog .pw-account-google')?.disabled===false,{},{timeout:45000});
  assert(await google.isEnabled());await page.screenshot({path:path.join(out,'account-provider-ready-390.png')});
  await page.locator('#pwAccountDialog .pw-account-guest').click();assert.equal(await page.locator('#pwAccountDialog').isVisible(),false);await c.close();
  console.log('PASS: actual login panel 8 responsive/theme cases incl offline guest/no data mutation, signed-out real SDK readiness, no actual account login');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
