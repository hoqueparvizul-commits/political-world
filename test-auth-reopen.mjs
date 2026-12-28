import assert from 'node:assert/strict';
import {prepareAccount} from './auth/adapter.mjs';
const config={projectId:'political-world-study',authDomain:'political-world-study.firebaseapp.com',apiKey:'AIzaSYNTHETIC',appId:'1:1:web:abc'};
const sdkStore=new Map(),IDB={type:'LOCAL',name:'indexedDB'},LOCAL={type:'LOCAL',name:'localStorage'},RESOLVER={};
const A={uid:'synthetic-A',emailVerified:true,isAnonymous:false,providerData:[{providerId:'google.com'}]};
const events=[];const wait=()=>new Promise(r=>setTimeout(r,10));
function fakeSDK({idb=true}={}){
 let apps=[],auth,callback,resolve;const appAPI={getApps:()=>apps,initializeApp:(options,name)=>{const a={name,options};apps.push(a);return a;}};
 let chosen;
 const authAPI={indexedDBLocalPersistence:IDB,browserLocalPersistence:LOCAL,browserPopupRedirectResolver:RESOLVER,
 initializeAuth(app,deps){assert.deepEqual(deps.persistence,[IDB,LOCAL]);assert.equal(deps.popupRedirectResolver,RESOLVER);if(auth)throw Object.assign(Error('already'),{code:'auth/already-initialized'});chosen=idb?IDB:LOCAL;
 const ready=new Promise(r=>resolve=r);auth={currentUser:null,authStateReady(){events.push('ready');return ready;}};
 queueMicrotask(()=>{const previous=sdkStore.get(chosen.name)||sdkStore.get(LOCAL.name)||null;auth.currentUser=previous;if(previous){sdkStore.set(chosen.name,previous);if(chosen!==LOCAL)sdkStore.delete(LOCAL.name);}resolve()});return auth;},
 getAuth:()=>auth,setPersistence:()=>assert.fail('Do not overwrite durable persistence during startup'),
 GoogleAuthProvider:class{setCustomParameters(){}},
 onIdTokenChanged(a,fn){callback=fn;queueMicrotask(()=>fn(a.currentUser));return()=>{callback=null}},
 reload:async()=>{},
 getIdTokenResult:async u=>({signInProvider:'google.com',claims:{email_verified:true,sub:u.uid},expirationTime:new Date(Date.now()+3600000).toISOString()}),
 signInWithPopup:async(a)=>{events.push('popup');a.currentUser=A;sdkStore.set(chosen.name,A);callback?.(A);},
 signOut:async(a)=>{a.currentUser=null;sdkStore.delete(chosen.name);callback?.(null);}
 };
 return ()=>Promise.resolve([appAPI,authAPI]);
}
async function boot(sdk){const c=await prepareAccount(config,sdk),ids=[],errors=[];const stop=c.watch(u=>ids.push(u?.uid??null),e=>errors.push(e));await wait();return {c,ids,errors,stop};}
let x=await boot(fakeSDK({idb:false}));assert.deepEqual(x.ids,[null]);await x.c.signIn();await wait();assert.deepEqual(x.ids,[null,A.uid]);x.stop();
x=await boot(fakeSDK());assert.deepEqual(x.ids,[A.uid],'old durable LocalStorage session restores into IndexedDB');assert.equal(events.filter(e=>e==='popup').length,1);x.stop();
x=await boot(fakeSDK());assert.deepEqual(x.ids,[A.uid],'fresh app launch restores durable SDK state with no popup');await x.c.signOut();await wait();assert.deepEqual(x.ids,[A.uid,null]);x.stop();
x=await boot(fakeSDK());assert.deepEqual(x.ids,[null]);assert.equal(events.filter(e=>e==='popup').length,1);x.stop();
console.log('PASS SDK hydration barrier, IDB/local persistence migration/reopen without extra popup, explicit logout relocks, no local app auth marker.');
