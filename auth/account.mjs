import {catalogueAllows} from './catalogue-scope.mjs';
import config from './config.mjs';
import {prepareAccount,validConfig,friendlyError} from './adapter.mjs?v=168';
import {snapshot} from './snapshot.mjs';
let client=null,preparing=null,identity=null,awaiting=false,opener=null,ready=false,unsubscribe=null;
const freshLanding=window.PWAccountFreshLanding===true;
const root=document.getElementById('pageContainer');
let openAccount,resumeAccount,startRequired,styleReady=Promise.resolve();
export async function resumeEnrolledSync(){await styleReady;return resumeAccount?.();}
export async function startRequiredAccount(explicit=false){await styleReady;return startRequired?.(explicit);}
export async function showAccount(trigger){await styleReady;openAccount?.(trigger);}
if(root){
  const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('./account.css',import.meta.url);styleReady=new Promise(resolve=>{link.addEventListener('load',resolve,{once:true});link.addEventListener('error',resolve,{once:true});});document.head.append(link);
  const dialog=document.createElement('dialog');dialog.id='pwAccountDialog';dialog.setAttribute('aria-labelledby','pwAccountHeading');dialog.setAttribute('aria-describedby','pwAccountIntro');
  dialog.innerHTML=`<div class="pw-account-page"><aside class="pw-account-brand"><img src="./pencil-figure-192.png" width="154" height="154" alt=""><span>Political World</span><small>Ran by Parvizul</small><p>A focused place to learn, revise and grow.</p></aside><div class="pw-account-inner">
  <button class="pw-account-close" type="button" aria-label="Close account">×</button>
  <img class="pw-account-logo" src="./pencil-figure-192.png" width="74" height="74" alt="">
  <div class="pw-account-kicker">POLITICAL WORLD · RAN BY PARVIZUL</div>
  <h1 id="pwAccountHeading">Your study space</h1>
  <p class="pw-account-intro" id="pwAccountIntro">Free to read without signing in. Sign in only if you want private sync across devices.</p>
  <div class="pw-account-profile" hidden><strong></strong><p></p></div>
  <button class="pw-account-google" type="button" aria-label="Sign in with Google" disabled><img src="${new URL('./google-sign-in.png',import.meta.url)}" alt="" height="44"></button>
  <button class="pw-account-signout" type="button" hidden>Sign out</button>
  <p class="pw-account-status" role="status" aria-live="polite"></p><button class="pw-account-retry pw-button" type="button" hidden>Try again</button>
  <details class="pw-account-sync"><summary>Privacy &amp; study data</summary><p>Signing in alone uploads no study data. Sync only the study categories you choose; free-text notes, calendar pins, answer drafts and College Buddy data stay out.</p><p class="pw-account-preview"></p></details>
  <section class="pw-account-cloud" hidden aria-labelledby="pwCloudHeading"><h2 id="pwCloudHeading">Private study sync</h2><p>Use the same Google account on your devices. Your guest progress stays separate.</p>
  <div class="pw-cloud-select"><label><input type="checkbox" data-sync-kind="progress"> Completed units</label><label><input type="checkbox" data-sync-kind="bookmark"> Unit bookmarks</label><label><input type="checkbox" data-sync-kind="savedTopic"> Saved topic references</label><label><input type="checkbox" data-sync-kind="psir"> PSIR progress</label><label><input type="checkbox" data-sync-kind="pref"> Theme and text size</label></div>
  <p class="pw-cloud-status" role="status" aria-live="polite"></p><button type="button" class="pw-button pw-cloud-review">Review sync</button><button type="button" class="pw-button pw-cloud-enable" hidden>Confirm private sync</button><button type="button" class="pw-button pw-cloud-stop" hidden>Turn off on this device</button><div class="pw-cloud-conflicts"></div></section>
  <button class="pw-account-guest" type="button">Continue without signing in</button>
  </div></div>`;
  document.body.append(dialog);
  const find=s=>dialog.querySelector(s),status=find('.pw-account-status'),google=find('.pw-account-google'),bye=find('.pw-account-signout'),guest=find('.pw-account-guest'),retry=find('.pw-account-retry');
  let engine=null,syncUid=null,reviewed=null,cloudGeneration=0,cloudBusy=false,authSequence=0,initialAuth=true,requestedAccount=false;
  let authLocked=false;const gate=locked=>{authLocked=locked;window.PWSetAuthGate?.(locked);};
  const cloud=find('.pw-account-cloud'),cloudStatus=find('.pw-cloud-status'),cloudReview=find('.pw-cloud-review'),cloudEnable=find('.pw-cloud-enable'),cloudStop=find('.pw-cloud-stop');
  const selected=()=>Array.from(cloud.querySelectorAll('[data-sync-kind]:checked'),e=>e.dataset.syncKind);
  const current=(uid,g)=>identity?.uid===uid&&cloudGeneration===g;
  function bridge(items){
    const {applyStudyItems}=syncModule;
    applyStudyItems(items,{state,storage:localStorage,saveState,applyTheme,updateUI:()=>{try{updateProgressUI();}catch(_){}}});
  }
  let syncModule=null;
  async function stopCloud(restore=true){if(engine){engine.stop({restore});engine=null;}cloudGeneration++;cloudBusy=false;reviewed=null;syncUid=null;cloudEnable.disabled=false;cloudReview.disabled=false;cloudEnable.hidden=true;cloudStop.hidden=true;cloudReview.hidden=false;cloud.querySelectorAll('[data-sync-kind]').forEach(e=>e.disabled=false);cloud.querySelector('.pw-cloud-conflicts').replaceChildren();}
  function syncPaint(v){
    cloudStatus.textContent=v.status==='offline'?'Offline. Changes stay pending on this device.':v.status==='error'?'Sync needs attention. Your local data is safe.':v.pending?v.pending+' change(s) pending':v.status==='stopped'?'Sync disabled on this device.':'Private sync active.';
    const container=cloud.querySelector('.pw-cloud-conflicts');container.replaceChildren();
    for(const [k,c] of v.conflicts){const row=document.createElement('div'),label=document.createElement('p');label.textContent='Different versions: '+c.local.kind+' · '+c.local.key;row.append(label);
      for(const [choice,text] of [['device','Keep this device'],['cloud','Use cloud version']]){const b=document.createElement('button');b.type='button';b.className='pw-button';b.textContent=text;b.onclick=()=>engine?.resolve(k,choice);row.append(b);}container.append(row);}
  }
  async function setupCloud(scope,mode){
    if(!identity||authLocked||cloudBusy)return;const uid=identity.uid,g=++cloudGeneration;cloudBusy=true;cloudReview.disabled=true;cloudStatus.textContent='Connecting privately…';
    try{await window.pwLoadDocs?.().catch(()=>{});syncModule=await import('./study-sync.mjs');if(!current(uid,g))return;const provider=await client.studySync(uid);if(!current(uid,g))return;
      const candidate=syncModule.createStudySync({storage:localStorage,provider,uid,scope,bridge,notify:syncPaint,isCurrent:()=>current(uid,g),isAllowed:catalogueAllows});
      if(mode==='resume'){engine=candidate;syncUid=uid;await candidate.resume();if(!current(uid,g))return;cloudReview.hidden=true;cloudStop.hidden=false;cloud.querySelectorAll('[data-sync-kind]').forEach(e=>e.disabled=true);}
      else{const counts=await candidate.review();if(!current(uid,g))return;reviewed={candidate,uid,g,scope};cloudStatus.textContent=counts.resuming?counts.resuming+' unfinished changes from your previous session. Confirm to resume that session; current guest progress stays separate.':counts.local+' selected local items, '+counts.cloud+' cloud items, '+counts.conflicts+' differing items. Confirm to combine; differing versions require an explicit choice.';cloudEnable.hidden=false;}
    }catch(e){if(current(uid,g))cloudStatus.textContent=e?.message==='PW_SYNC_PREVIOUS_SCOPE'?'Previous session has unfinished changes. Select its original categories before resuming.':'Private sync unavailable. Your local data is unchanged.';}finally{if(current(uid,g)){cloudBusy=false;cloudReview.disabled=false;}}
  }
  cloudReview.onclick=()=>{const scope=selected();if(!scope.length){cloudStatus.textContent='Choose at least one study category.';return;}void setupCloud(scope,'review');};
  cloud.querySelectorAll('[data-sync-kind]').forEach(box=>box.onchange=()=>{if(!engine){const invalidated=!!reviewed||cloudBusy;cloudGeneration++;cloudBusy=false;cloudReview.disabled=false;reviewed=null;cloudEnable.hidden=true;if(invalidated)cloudStatus.textContent='Selection changed. Review sync again.';}});
  cloudEnable.onclick=async()=>{const r=reviewed;if(!r||cloudBusy||!current(r.uid,r.g))return;cloudBusy=true;cloudEnable.disabled=true;try{engine=r.candidate;syncUid=r.uid;await engine.enable();if(!current(r.uid,r.g))return;cloudEnable.hidden=true;cloudReview.hidden=true;cloudStop.hidden=false;cloud.querySelectorAll('[data-sync-kind]').forEach(e=>e.disabled=true);reviewed=null;}catch(e){if(current(r.uid,r.g)){cloudStatus.textContent='Could not start sync. Check your connection and review again.';engine=null;reviewed=null;}}finally{if(current(r.uid,r.g)){cloudBusy=false;cloudEnable.disabled=false;}}};
  cloudStop.onclick=()=>{void stopCloud(true).catch(()=>{cloudStatus.textContent='Could not restore the guest session. Please keep this account open and retry.';});};
  async function accountChanged(u){
    const sequence=++authSequence;
    gate(window.PWRequiresPrivateCheck?.()===true);
    function failPrivate(message){
      identity=null;ready=false;status.textContent=message;retry.hidden=false;paint();
      if(window.PWRequiresPrivateCheck?.()||authLocked)window.PWPrivateCheckFailed?.();
      else if(requestedAccount)openAccount(null,false);
    }
    try{if((identity&&identity.uid!==u?.uid)||(syncUid&&syncUid!==u?.uid))await stopCloud(true);}catch{failPrivate('Could not safely close the previous study session. Please retry.');return;}if(sequence!==authSequence)return;
    let enrollment;
    try{
      syncModule=await import('./study-sync.mjs');enrollment=syncModule.activeEnrollment(localStorage);
      if(window.PWRequiresPrivateCheck?.()&&!enrollment)throw Error('PW_SYNC_ENROLLMENT_INVALID');
      if(enrollment&&enrollment.uid!==u?.uid){
        if(enrollment.scope.includes('savedTopic'))await window.pwLoadDocs?.();
        if(sequence!==authSequence)return;
        syncModule.restoreEnrollment(localStorage,bridge,catalogueAllows);
        if(window.PWRequiresPrivateCheck?.())throw Error('PW_SYNC_RESTORE_INCOMPLETE');
      }
    }catch{failPrivate('Existing private study session needs verification before continuing.');return;}
    if(sequence!==authSequence)return;
    identity=u;cloud.hidden=!u;ready=true;status.textContent='';paint();
    const resumeScope=enrollment&&u&&enrollment.uid===u.uid&&!engine?enrollment.scope:null;
    if(u){try{localStorage.setItem('political_world_welcome_seen_v1','yes');}catch(_){}}gate(false);paint();
    if(resumeScope){for(const box of cloud.querySelectorAll('[data-sync-kind]'))box.checked=resumeScope.includes(box.dataset.syncKind);void setupCloud(resumeScope,'resume');}
    if(u&&navigator.onLine&&navigator.serviceWorker?.ready)navigator.serviceWorker.ready.then(reg=>reg.active?.postMessage({type:'PW_AUTH_WARM_STATIC'})).catch(()=>{});
    if(u&&!requestedAccount&&dialog.open){close();}
    initialAuth=false;
  }
  function paint(){
    const signedIn=!!identity;find('#pwAccountHeading').textContent=signedIn?'Study account':'Your study space';find('#pwAccountIntro').textContent=signedIn?'Manage your Google account and private study sync. All study materials remain free.':'Free to read without signing in. Sign in only if you want private sync across devices.';
     const profile=find('.pw-account-profile');profile.hidden=!identity;cloud.hidden=!identity;profile.querySelector('strong').textContent=identity?.displayName||'Google account';profile.querySelector('p').textContent=identity?.email||'';
    google.hidden=!!identity;google.disabled=awaiting||!client||!ready;bye.hidden=!identity;bye.disabled=awaiting;guest.hidden=false;guest.textContent=identity?'Back to studying':'Continue without signing in';find('.pw-account-close').hidden=false;
    const label=root.querySelector('[data-pw-account-entry] p');if(label)label.textContent=identity?'Google account linked':'Optional Google sync · Free without signing in';
  }
  function prepare(){
    if(client||preparing)return;
    if(!validConfig(config)){if(requestedAccount)openAccount(null,false);window.PWPrivateCheckFailed?.();status.textContent='Google sign-in has not been configured yet. Please try again later.';return;}
    retry.hidden=true;status.textContent='Preparing secure Google sign-in…';preparing=prepareAccount(config).then(c=>{
      client=c;unsubscribe=c.watch(u=>accountChanged(u),()=>{ready=false;identity=null;if(window.PWRequiresPrivateCheck?.()||authLocked)window.PWPrivateCheckFailed?.();else if(requestedAccount)openAccount(null);paint();status.textContent='Could not verify account status. Connect and try again.';retry.hidden=false;});paint();
    }).catch(e=>{if(requestedAccount)openAccount(null,false);window.PWPrivateCheckFailed?.();status.textContent=friendlyError(e);retry.hidden=false;}).finally(()=>{preparing=null;});
  }
  resumeAccount=()=>{prepare();};
  startRequired=(retryRequested=false)=>{requestedAccount=false;if(retryRequested&&!preparing){unsubscribe?.();unsubscribe=null;client=null;ready=false;}const u=new URL(location.href);if(u.searchParams.has('account')){u.searchParams.delete('account');history.replaceState(history.state,'',u);}prepare();};
  let closeHandled=true;
  openAccount=function(trigger,autoPrepare=true){if(trigger)requestedAccount=true;opener=trigger;document.getElementById('pwAccountLoading')?.remove();if(!dialog.open){closeHandled=false;if(trigger?.isConnected){trigger.disabled=false;trigger.focus({preventScroll:true});}dialog.showModal();}let s;if(!authLocked&&identity)try{s=snapshot(localStorage);}catch{}find('.pw-account-preview').textContent=s?`On this device: ${s.progress.length} completed units, ${s.bookmarks.length} bookmarked units and ${s.savedTopics.length} saved topics. Sync is optional.`:'Sync is optional and requires explicit review after sign-in.';paint();if(autoPrepare)prepare();};
  function finishClose(){
    if(dialog.open||closeHandled)return;closeHandled=true;
    const u=new URL(location.href);u.searchParams.delete('account');history.replaceState(history.state,'',u);
    if(freshLanding){try{localStorage.setItem('pw_account_landing_seen_v1','yes');localStorage.setItem('political_world_welcome_seen_v1','yes');}catch(_){}}
    // The lazy bridge temporarily disables its opener. Restore keyboard focus to the
    // actual current control immediately after Escape/Close/Guest, even after a rerender.
    const target=opener?.isConnected&&!opener.disabled?opener:root.querySelector('[data-pw-account-entry] button:not([disabled])')||document.getElementById('pwToolsShortcut');
    target?.focus({preventScroll:true});
  }
  function close(){if(dialog.open)dialog.close();finishClose();requestedAccount=false;}
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  dialog.addEventListener('close',()=>{finishClose();});
  dialog.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.stopPropagation();e.preventDefault();}});
  find('.pw-account-close').onclick=close;guest.onclick=close;retry.onclick=()=>{if(preparing||awaiting)return;unsubscribe?.();unsubscribe=null;client=null;ready=false;paint();prepare();};
  function action(work){if(awaiting||!client)return;awaiting=true;status.textContent='Working…';paint();let pending;try{pending=work();}catch(e){pending=Promise.reject(e);}Promise.resolve(pending).then(()=>{status.textContent='';},e=>{status.textContent=friendlyError(e);}).finally(()=>{awaiting=false;paint();});}
  google.onclick=()=>action(()=>client.signIn());bye.onclick=()=>action(async()=>{gate(window.PWRequiresPrivateCheck?.()===true);paint();try{await stopCloud(true);requestedAccount=false;return await client.signOut();}catch(error){const held=window.PWRequiresPrivateCheck?.()===true;gate(held);if(held)window.PWPrivateCheckFailed?.();throw error;}});
}
