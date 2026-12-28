export const APP_NAME='political-world-auth-v1';
const SDK='https://www.gstatic.com/firebasejs/13.5.1/';
export function validConfig(c){
  return !!c && /^political-world(?:-study)?(?:-[a-z0-9]+)?$/.test(c.projectId||'') &&
    c.authDomain===c.projectId+'.firebaseapp.com' &&
    /^AIza[\w-]+$/.test(c.apiKey||'') && /^1:\d+:web:[a-f0-9]+$/.test(c.appId||'');
}
export function friendlyError(e){
  return ({
    'auth/popup-blocked':'Your browser blocked the sign-in window. Allow pop-ups and try again.',
    'auth/popup-closed-by-user':'Sign-in was cancelled.',
    'auth/unauthorized-domain':'This website has not been authorized for Google sign-in.',
    'auth/network-request-failed':'Check your connection and try again.',
    'auth/operation-not-allowed':'Google sign-in is not yet enabled.',
    'auth/cancelled-popup-request':'Sign-in was cancelled.'
  })[e?.code] || 'Google sign-in is unavailable right now. Please try again.';
}
// Never trust app storage flags or a Google-looking provider list alone.
export async function verifiedGoogleSession(auth,api,user,{force=true,now=Date.now}={}){
  const eligible=()=>!!user&&auth.currentUser===user&&typeof user.uid==='string'&&user.uid.length>0&&user.isAnonymous!==true&&user.emailVerified===true&&user.providerData?.some(p=>p.providerId==='google.com');
  if(!eligible())throw new Error('PW_UNVERIFIED_SESSION');
  let token;
  try{
    if(force)await api.reload(user);
    token=await api.getIdTokenResult(user,force);
  }catch(error){
    if(error?.code!=='auth/network-request-failed'||!eligible())throw error;
    token=await api.getIdTokenResult(user,false);
  }
  const expires=Date.parse(token?.expirationTime);
  if(!eligible()||token?.signInProvider!=='google.com'||token.claims?.email_verified!==true||token.claims?.sub!==user.uid||!Number.isFinite(expires)||expires<=now())throw new Error('PW_UNVERIFIED_SESSION');
  return {identity:{uid:user.uid,displayName:user.displayName||'',email:user.email||''},expires};
}
export function watchVerifiedGoogle(auth,api,fn,err=()=>{}){
  let alive=true,epoch=0,pending=null,timer=null,seen=false,published=null,previousUser=null;
  const clear=()=>{if(timer!==null)clearTimeout(timer);timer=null;};
  const current=(u,g)=>alive&&g===epoch&&auth.currentUser===u;
  async function publish(identity){
    const uid=identity?.uid??null;if(seen&&uid===published)return;
    seen=true;published=uid;await fn(identity);
  }
  function observe(user,expiry=false){
    if(!alive)return;
    // The SDK can emit a token event during our own forced refresh; do not recurse.
    if(user&&pending?.user===user)return;
    clear();const force=!expiry&&previousUser!==user;previousUser=user;const g=++epoch;
    pending=user?{user,g}:null;
    if(!user){void publish(null);return;}
    // Immediately relock if the underlying SDK identity changes while verification runs.
    if(force&&published!==null)void publish(null);
    void (async()=>{
      try{
        const result=await verifiedGoogleSession(auth,api,user,{force});
        if(!current(user,g))return;
        // Permit expiry/revocation to invalidate a slow UI callback too.
        if(pending?.g===g)pending=null;
        timer=setTimeout(()=>{if(current(user,g))observe(user,true);},Math.max(1,Math.min(result.expires-Date.now(),2147483647)));
        await publish(result.identity);
      }catch(error){
        if(!current(user,g))return;
        await publish(null);
        if(current(user,g))err(error);
      }finally{if(pending?.g===g)pending=null;}
    })();
  }
  const unsubscribe=api.onIdTokenChanged(auth,u=>observe(u),error=>{if(!alive)return;const g=++epoch;pending=null;clear();previousUser=null;void publish(null).then(()=>{if(alive&&g===epoch)err(error);});});
  return ()=>{alive=false;epoch++;pending=null;clear();unsubscribe?.();};
}
export async function prepareAccount(config, load=()=>Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js')])){
  if(!validConfig(config))throw new Error('PW_CONFIG_INVALID');
  const [appApi,authApi]=await load();
  const app=appApi.getApps().find(a=>a.name===APP_NAME)||appApi.initializeApp(config,APP_NAME);
  if(app.options.projectId!==config.projectId||app.options.appId!==config.appId||app.options.apiKey!==config.apiKey)throw new Error('PW_PROJECT_MISMATCH');
  // Let the SDK restore and migrate its own durable session on startup.
  // Prefer IndexedDB, fall back to localStorage; never replace it with a
  // temporary application marker or rewrite persistence on every relaunch.
  let auth;
  try{
    auth=authApi.initializeAuth(app,{persistence:[authApi.indexedDBLocalPersistence,authApi.browserLocalPersistence],popupRedirectResolver:authApi.browserPopupRedirectResolver});
  }catch(error){
    if(error?.code!=='auth/already-initialized')throw error;
    auth=authApi.getAuth(app);
  }
  await auth.authStateReady();
  const google=new authApi.GoogleAuthProvider();
  google.setCustomParameters({prompt:'select_account'});
  return {
    watch(fn,err){return watchVerifiedGoogle(auth,authApi,fn,err);},
    // Direct gesture: no asynchronous imports or await before opening popup.
    signIn(){return authApi.signInWithPopup(auth,google).then(()=>undefined);},
    async studySync(uid){const m=await import('./sync-provider.mjs');return m.createSyncProvider(app,auth,uid);},
    signOut(){return authApi.signOut(auth);}
  };
}
