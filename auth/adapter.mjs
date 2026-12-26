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
export async function prepareAccount(config, load=()=>Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js')])){
  if(!validConfig(config))throw new Error('PW_CONFIG_INVALID');
  const [appApi,authApi]=await load();
  const app=appApi.getApps().find(a=>a.name===APP_NAME)||appApi.initializeApp(config,APP_NAME);
  if(app.options.projectId!==config.projectId||app.options.appId!==config.appId||app.options.apiKey!==config.apiKey)throw new Error('PW_PROJECT_MISMATCH');
  const auth=authApi.getAuth(app);
  await authApi.setPersistence(auth,authApi.browserLocalPersistence);
  const google=new authApi.GoogleAuthProvider();
  google.setCustomParameters({prompt:'select_account'});
  return {
    watch(fn,err){return authApi.onAuthStateChanged(auth,u=>fn(u?{uid:u.uid,displayName:u.displayName||'',email:u.email||''}:null),err);},
    // Direct gesture: no asynchronous imports or await before opening popup.
    signIn(){return authApi.signInWithPopup(auth,google).then(()=>undefined);},
    signOut(){return authApi.signOut(auth);}
  };
}
