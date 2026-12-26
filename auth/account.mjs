import config from './config.mjs';
import {prepareAccount,validConfig,friendlyError} from './adapter.mjs';
import {snapshot} from './snapshot.mjs';
let client=null,preparing=null,identity=null,awaiting=false,opener=null,ready=false,unsubscribe=null;
const freshLanding=window.PWAccountFreshLanding===true;
const root=document.getElementById('pageContainer');
let openAccount,styleReady=Promise.resolve();
export async function showAccount(trigger){await styleReady;openAccount?.(trigger);}
if(root){
  const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('./account.css',import.meta.url);styleReady=new Promise(resolve=>{link.addEventListener('load',resolve,{once:true});link.addEventListener('error',resolve,{once:true});});document.head.append(link);
  const dialog=document.createElement('dialog');dialog.id='pwAccountDialog';dialog.setAttribute('aria-labelledby','pwAccountHeading');
  dialog.innerHTML=`<div class="pw-account-page"><aside class="pw-account-brand"><img src="./pencil-figure-192.png" width="154" height="154" alt=""><span>Political World</span><small>Ran by Parvizul</small><p>A focused place to learn, revise and grow.</p></aside><div class="pw-account-inner">
  <button class="pw-account-close" type="button" aria-label="Close account">×</button>
  <img class="pw-account-logo" src="./pencil-figure-192.png" width="74" height="74" alt="">
  <div class="pw-account-kicker">POLITICAL WORLD · RAN BY PARVIZUL</div>
  <h1 id="pwAccountHeading">Your study space</h1>
  <p class="pw-account-intro">Sign in with Google to link your account, or keep learning as a guest. All study materials remain free.</p>
  <div class="pw-account-profile" hidden><strong></strong><p></p></div>
  <button class="pw-account-google" type="button" aria-label="Sign in with Google" disabled><img src="${new URL('./google-sign-in.png',import.meta.url)}" alt="" height="44"></button>
  <button class="pw-account-signout" type="button" hidden>Sign out</button>
  <p class="pw-account-status" role="status" aria-live="polite"></p><button class="pw-account-retry pw-button" type="button" hidden>Try again</button>
  <details class="pw-account-sync"><summary>Privacy & study data</summary><p>Signing in does not upload your study data. Your local study materials and guest progress stay on this device.</p><p>Optional study sync is not yet available. A future version will ask you before uploading selected progress, bookmarks, saved topics, PSIR progress or preferences. Notes, calendars and answers are excluded.</p><p class="pw-account-preview"></p></details>
  <button class="pw-account-guest" type="button">Continue as guest</button>
  </div></div>`;
  document.body.append(dialog);
  const find=s=>dialog.querySelector(s),status=find('.pw-account-status'),google=find('.pw-account-google'),bye=find('.pw-account-signout'),guest=find('.pw-account-guest'),retry=find('.pw-account-retry');
  function paint(){
    const profile=find('.pw-account-profile');profile.hidden=!identity;profile.querySelector('strong').textContent=identity?.displayName||'Google account';profile.querySelector('p').textContent=identity?.email||'';
    google.hidden=!!identity;google.disabled=awaiting||!client||!ready;bye.hidden=!identity;bye.disabled=awaiting;guest.textContent=identity?'Back to studying':'Continue as guest';
    const label=root.querySelector('[data-pw-account-entry] p');if(label)label.textContent=identity?'Google account linked':'Optional Google sign-in';
  }
  function prepare(){
    if(client||preparing)return;
    if(!validConfig(config)){status.textContent='Google linking has not been configured yet. Guest access works normally.';return;}
    retry.hidden=true;status.textContent='Preparing secure Google sign-in…';preparing=prepareAccount(config).then(c=>{
      client=c;unsubscribe=c.watch(u=>{identity=u;ready=true;status.textContent='';paint();},()=>{ready=false;paint();status.textContent='Could not verify account status.';retry.hidden=false;});paint();
    }).catch(e=>{status.textContent=friendlyError(e);retry.hidden=false;}).finally(()=>{preparing=null;});
  }
  let closeHandled=true;
  openAccount=function(trigger){opener=trigger;const u=new URL(location.href);u.searchParams.set('account','1');history.replaceState(history.state,'',u);if(!dialog.open){closeHandled=false;if(trigger?.isConnected){trigger.disabled=false;trigger.focus({preventScroll:true});}dialog.showModal();}let s;try{s=snapshot(localStorage);}catch{s={progress:[],bookmarks:[],savedTopics:[]};}find('.pw-account-preview').textContent=`On this device: ${s.progress.length} completed units, ${s.bookmarks.length} bookmarked units and ${s.savedTopics.length} saved topics. No study data has been sent.`;paint();prepare();};
  function finishClose(){
    if(dialog.open||closeHandled)return;closeHandled=true;
    const u=new URL(location.href);u.searchParams.delete('account');history.replaceState(history.state,'',u);
    if(freshLanding){try{localStorage.setItem('pw_account_landing_seen_v1','yes');localStorage.setItem('political_world_welcome_seen_v1','yes');}catch(_){}}
    // The lazy bridge temporarily disables its opener. Restore keyboard focus to the
    // actual current control immediately after Escape/Close/Guest, even after a rerender.
    const target=opener?.isConnected&&!opener.disabled?opener:root.querySelector('[data-pw-account-entry] button:not([disabled])')||document.getElementById('pwToolsShortcut');
    target?.focus({preventScroll:true});
  }
  function close(){if(dialog.open)dialog.close();finishClose();}
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  dialog.addEventListener('close',finishClose);
  dialog.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.stopPropagation();e.preventDefault();}});
  find('.pw-account-close').onclick=close;guest.onclick=close;retry.onclick=()=>{if(preparing||awaiting)return;unsubscribe?.();unsubscribe=null;client=null;ready=false;paint();prepare();};
  function action(work){if(awaiting||!client)return;awaiting=true;status.textContent='Working…';paint();let pending;try{pending=work();}catch(e){pending=Promise.reject(e);}Promise.resolve(pending).then(()=>{status.textContent='';},e=>{status.textContent=friendlyError(e);}).finally(()=>{awaiting=false;paint();});}
  google.onclick=()=>action(()=>client.signIn());bye.onclick=()=>action(()=>client.signOut());
}
