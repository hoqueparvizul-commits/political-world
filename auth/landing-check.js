// Tiny startup bridge. No account SDK or data is loaded on normal guest launch.
(function(){
  const url=new URL(location.href),explicit=url.searchParams.get('account')==='1';
  const home=(!url.hash||url.hash==='#/'||url.hash==='#/home')&&!url.searchParams.has('view')&&!url.searchParams.has('university');
  const prior=['political_world_welcome_seen_v1','political_world_pw_v6','political_world_v5_clean','pw_saved_topics_v1','pw_account_landing_seen_v1'];
  let fresh=false;try{fresh=home&&!prior.some(k=>localStorage.getItem(k)!==null);}catch(_){}
  window.PWAccountLandingPending=explicit||fresh;window.PWAccountFreshLanding=fresh;
  let loading=null;
  function open(trigger){
    if(!loading)loading=import('./account.mjs').catch(e=>{loading=null;throw e;});
    if(trigger)trigger.disabled=true;
    loading.then(m=>m.showAccount(trigger),()=>{
      window.PWAccountLandingPending=false;
      if(trigger){const p=trigger.closest('[data-pw-account-entry]')?.querySelector('p');if(p)p.textContent='Account unavailable offline. Guest access is unchanged.';}
      else{const u=new URL(location.href);u.searchParams.delete('account');history.replaceState(history.state,'',u);}
    }).finally(()=>{if(trigger)trigger.disabled=false;});
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const root=document.getElementById('pageContainer');if(!root)return;
    function mount(){
      const update=root.querySelector('#pwAppUpdateSettings');
      if(!update||root.querySelector('[data-pw-account-entry]'))return;
      const card=document.createElement('section');card.className='pw-panel pw-tools-card pw-account-entry';card.dataset.pwAccountEntry='';
      card.innerHTML='<div><h2>Study account</h2><p>Optional Google sign-in</p></div><button type="button" class="pw-button">Account</button>';
      card.querySelector('button').onclick=e=>open(e.currentTarget);update.insertAdjacentElement('afterend',card);
    }
    new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount();
    if(window.PWAccountLandingPending)open(null);
  },{once:true});
})();
