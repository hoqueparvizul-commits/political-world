// Optional Google account for private sync. Reading is free without signing in.
(function(){
 window.PWAccountLandingPending=false;window.PWAccountFreshLanding=false;
 window.PWSetAuthGate=function(){document.documentElement.classList.remove('pw-auth-locked');const app=document.getElementById('appRoot');if(app){app.inert=false;app.removeAttribute('aria-hidden');}document.getElementById('pwAccountLoading')?.remove();};
 let loading=null;
 function open(trigger){
  if(!loading)loading=import('./account.mjs?v=168').catch(e=>{loading=null;throw e;});
  if(trigger)trigger.disabled=true;
  loading.then(m=>m.showAccount(trigger),()=>{if(trigger)trigger.textContent='Try again';}).finally(()=>{if(trigger)trigger.disabled=false;});
 }
 document.addEventListener('DOMContentLoaded',()=>{
  window.PWSetAuthGate();
  const root=document.getElementById('pageContainer');if(!root)return;
  function mount(){
   const update=root.querySelector('#pwAppUpdateSettings');if(!update||root.querySelector('[data-pw-account-entry]'))return;
   const card=document.createElement('section');card.className='pw-panel pw-tools-card pw-account-entry';card.dataset.pwAccountEntry='';
   card.innerHTML='<div><h2>Study account</h2><p>Optional Google sync · Free to read without signing in</p></div><button type="button" class="pw-button">Manage account</button>';
   card.querySelector('button').onclick=e=>open(e.currentTarget);update.insertAdjacentElement('beforebegin',card);
  }
  new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount();
  // Resume an existing signed-in session in background; never block guest reading.
  let enrolled=false;try{enrolled=!!localStorage.getItem('pw_study_sync_enrollment_v1')||localStorage.getItem('political_world_welcome_seen_v1')==='yes';}catch(_){}
  if(enrolled){if(!loading)loading=import('./account.mjs?v=168').catch(()=>null);loading?.then(m=>m?.startRequiredAccount()).catch(()=>{});}
 },{once:true});
})();
