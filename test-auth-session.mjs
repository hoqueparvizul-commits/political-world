import assert from 'node:assert/strict';
import {verifiedGoogleSession,watchVerifiedGoogle,prepareAccount} from './auth/adapter.mjs';
const errNetwork=()=>Object.assign(Error('offline'),{code:'auth/network-request-failed'});
const user=uid=>({uid,emailVerified:true,isAnonymous:false,providerData:[{providerId:'google.com'}],email:uid+'@example.invalid'});
const token=(u,extra={})=>({signInProvider:'google.com',claims:{email_verified:true,sub:u.uid},expirationTime:new Date(Date.now()+3600000).toISOString(),...extra});
const A=user('synthetic-A'), B=user('synthetic-B'),auth={currentUser:A};
let calls=[];
const api={reload:async u=>{calls.push('reload:'+u.uid)},getIdTokenResult:async(u,force)=>{calls.push('token:'+u.uid+':'+force);return token(u)}};
assert.equal((await verifiedGoogleSession(auth,api,A)).identity.uid,A.uid);assert.deepEqual(calls,['reload:synthetic-A','token:synthetic-A:true']);
const offline={...api,reload:async()=>{throw errNetwork()},getIdTokenResult:async(u,force)=>{assert.equal(force,false);return token(u)}};
assert.equal((await verifiedGoogleSession(auth,offline,A)).identity.uid,A.uid);
for(const bad of [{expirationTime:new Date(Date.now()-10).toISOString()},{signInProvider:'password'},{claims:{sub:A.uid}},{claims:{email_verified:true,sub:B.uid}}]){
 await assert.rejects(verifiedGoogleSession(auth,{...offline,getIdTokenResult:async()=>token(A,bad)},A),/PW_UNVERIFIED_SESSION/);
}
await assert.rejects(verifiedGoogleSession(auth,{reload:async()=>{throw Object.assign(Error('disabled'),{code:'auth/user-disabled'})},getIdTokenResult:()=>assert.fail('not network fallback')},A),/disabled/);
await assert.rejects(verifiedGoogleSession(auth,offline,B),/PW_UNVERIFIED_SESSION/);
const invalid={...A,emailVerified:false};auth.currentUser=invalid;await assert.rejects(verifiedGoogleSession(auth,offline,invalid),/PW_UNVERIFIED_SESSION/);auth.currentUser=A;
const wait=()=>new Promise(r=>setTimeout(r,10));const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return{promise,resolve,reject}};
const slow=deferred();let observe=null,published=[],errors=[];
const raceApi={onIdTokenChanged(a,fn){observe=fn;return()=>{observe=null}},reload:async()=>{},getIdTokenResult:async(u,force)=>{if(u===A)return slow.promise;return token(u)}};
const stop=watchVerifiedGoogle(auth,raceApi,async i=>published.push(i?.uid??null),e=>errors.push(e));
observe(A);await wait();auth.currentUser=B;observe(B);await wait();assert.deepEqual(published,['synthetic-B']);slow.resolve(token(A));await wait();assert.deepEqual(published,['synthetic-B']);auth.currentUser=null;observe(null);await wait();assert.deepEqual(published,['synthetic-B',null]);stop();assert.equal(observe,null);assert.equal(errors.length,0);
let authEvents=[],authErrors=[],refreshes=0,listener;
auth.currentUser=A;
const timed={onIdTokenChanged(a,fn){listener=fn;return()=>{listener=null}},reload:async()=>{},getIdTokenResult:async(u,force)=>{refreshes++;if(refreshes===1){listener(u);return token(u,{expirationTime:new Date(Date.now()+60).toISOString()});}throw errNetwork();}};
const cancel=watchVerifiedGoogle(auth,timed,i=>authEvents.push(i?.uid??null),e=>authErrors.push(e));
listener(A);await wait();assert.deepEqual(authEvents,[A.uid]);assert.equal(refreshes,1,'own refresh callback must not recurse');await new Promise(r=>setTimeout(r,120));assert.deepEqual(authEvents,[A.uid,null]);assert(authErrors.length);cancel();
console.log('PASS actual adapter online forced token/reload; only same SDK user unexpired Google verified cached ID accepted offline; expired/wrong-provider/missing verification/UID mismatch rejected; stale callback ignored; signout null; expiry revokes UI identity; no recursion or network.');
