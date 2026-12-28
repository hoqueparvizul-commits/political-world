// Required Google auth gate for application UI. Static public assets remain public.
// Never treat a local marker as an authenticated session.
(function(){
 // Older releases wrote account=1 into the launch URL. That is not a request to re-open sign-in.
 window.PWAccountLandingPending=true;window.PWAccountFreshLanding=false;
 let loading=null,verified=false;
 function setLock(locked){
  verified=!locked;document.documentElement.classList.toggle('pw-auth-locked',locked);
  const app=document.getElementById('appRoot');if(app){app.inert=locked;if(locked)app.setAttribute('aria-hidden','true');else app.removeAttribute('aria-hidden');}
  if(!locked)document.getElementById('pwAccountLoading')?.remove();
 }
 window.PWSetAuthGate=setLock;
 function fallback(){
  const old=document.getElementById('pwAccountLoading');if(old)old.remove();
  const box=document.createElement('div');box.id='pwAccountLoading';box.setAttribute('role','status');box.innerHTML='<h1>Political World</h1><p>Secure sign-in is temporarily unavailable. Connect to the internet and try again.</p><button type="button">Try again</button>';box.querySelector('button').onclick=()=>open(null);document.body.append(box);
 }
 function open(trigger){
  if(!loading)loading=import('./account.mjs?v=167').catch(e=>{loading=null;throw e;});
  if(trigger)trigger.disabled=true;
  loading.then(m=>m.showAccount(trigger),()=>{if(!verified)fallback();}).finally(()=>{if(trigger)trigger.disabled=false;});
 }
 document.addEventListener('DOMContentLoaded',()=>{
  setLock(true);const root=document.getElementById('pageContainer');if(!root)return;
  const box=document.createElement('div');box.id='pwAccountLoading';box.setAttribute('role','status');box.innerHTML='<h1>Political World</h1><p>Opening your study space…</p>';document.body.append(box);
  function mount(){
   const update=root.querySelector('#pwAppUpdateSettings');if(!update||root.querySelector('[data-pw-account-entry]'))return;
   const card=document.createElement('section');card.className='pw-panel pw-tools-card pw-account-entry';card.dataset.pwAccountEntry='';
   card.innerHTML='<div><h2>Study account</h2><p>Google account · Private study sync</p></div><button type="button" class="pw-button">Manage account</button>';
   card.querySelector('button').onclick=e=>open(e.currentTarget);update.insertAdjacentElement('beforebegin',card);
  }
  new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount();
  if(!loading)loading=import('./account.mjs?v=167').catch(e=>{loading=null;throw e;});
  loading.then(m=>m.startRequiredAccount(),fallback);
 },{once:true});
})();
