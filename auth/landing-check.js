// Optional Google account for private sync. Never reveal an enrolled cache before verification.
(function(){
 const ACTIVE='pw_study_sync_active_v1';
 function hasPrivateEnrollment(){try{return localStorage.getItem(ACTIVE)!==null;}catch(_){return false;}}
 let loading=null,held=hasPrivateEnrollment();
 window.PWRequiresPrivateCheck=hasPrivateEnrollment;
 window.PWAccountLandingPending=held;window.PWAccountFreshLanding=false;
 const style=document.createElement('style');style.textContent='.pw-auth-locked #appRoot{visibility:hidden;pointer-events:none}.pw-auth-locked #pwAccountLoading{position:fixed;inset:0;display:grid;place-content:center;text-align:center;padding:24px;background:var(--pw-panel,#f7f7f7);color:var(--pw-ink,#171717);z-index:9999}.pw-auth-locked #pwAccountLoading button{padding:12px;min-height:44px}';document.head.append(style);
 function status(failed=false){
  if(!held||!document.body)return;
  let box=document.getElementById('pwAccountLoading');
  if(!box){box=document.createElement('div');box.id='pwAccountLoading';box.setAttribute('role','status');document.body.append(box);}
  box.innerHTML=failed?'<h1>Political World</h1><p>Could not verify your saved private study space. Reconnect and try again; your data is kept safely on this device.</p><button type="button">Try again</button>':'<h1>Political World</h1><p>Opening your saved study space…</p>';
  if(failed)box.querySelector('button').onclick=()=>resume(true);
 }
 function setLock(locked){
  held=!!locked;window.PWAccountLandingPending=held;
  document.documentElement.classList.toggle('pw-auth-locked',held);
  const app=document.getElementById('appRoot');if(app){app.inert=held;if(held)app.setAttribute('aria-hidden','true');else app.removeAttribute('aria-hidden');}
  if(held)status();else document.getElementById('pwAccountLoading')?.remove();
 }
 window.PWSetAuthGate=setLock;window.PWPrivateCheckFailed=()=>{if(hasPrivateEnrollment()||held){setLock(true);status(true);}};
 // Set the visual guard before app initialization. Guests with no enrolled data stay entirely free.
 setLock(held);
 function module(){if(!loading)loading=import('./account.mjs?v=173').catch(e=>{loading=null;throw e;});return loading;}
 function resume(retry=false){module().then(m=>m.startRequiredAccount(retry),()=>window.PWPrivateCheckFailed()).catch(()=>window.PWPrivateCheckFailed());}
 function open(trigger){if(trigger)trigger.disabled=true;module().then(m=>m.showAccount(trigger),()=>{if(trigger)trigger.textContent='Try again';}).finally(()=>{if(trigger)trigger.disabled=false;});}
 document.addEventListener('DOMContentLoaded',()=>{
  setLock(held);const root=document.getElementById('pageContainer');if(!root)return;
  function mount(){
   const update=root.querySelector('#pwAppUpdateSettings');if(!update||root.querySelector('[data-pw-account-entry]'))return;
   const card=document.createElement('section');card.className='pw-panel pw-tools-card pw-account-entry';card.dataset.pwAccountEntry='';
   card.innerHTML='<div><h2>Study account</h2><p>Optional Google sync · Free to read without signing in</p></div><button type="button" class="pw-button">Manage account</button>';
   card.querySelector('button').onclick=e=>open(e.currentTarget);update.insertAdjacentElement('beforebegin',card);
  }
  new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount();
  let known=held;try{known=known||localStorage.getItem('political_world_welcome_seen_v1')==='yes';}catch(_){}
  if(known)resume();
 },{once:true});
})();
