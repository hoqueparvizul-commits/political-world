import assert from 'node:assert/strict';
import {itemsFromSnapshot,firstMerge,changes,identity,decidePending,topicKey,itemId} from './auth/sync-model.mjs';
import {applyStudyItems,createStudySync,activeEnrollment,restoreEnrollment} from './auth/study-sync.mjs';
const local={progress:['p-0'],bookmarks:['p-0'],savedTopics:[JSON.stringify(['gu','p',0,'Title',0])],preferences:{darkMode:false,fontSize:'md'},psir:[]};
const a=itemsFromSnapshot(local);const completed=a.get(JSON.stringify(['progress','p-0']));
const remote=new Map([[identity(completed),{...completed,deleted:true,revision:2}]]);
const p=firstMerge(a,remote);assert.equal(p.conflicts.size,1);assert.equal(p.upload.size,4);assert.equal(decidePending({item:completed,expected:1},remote.values().next().value),'conflict');assert.equal(await itemId(completed).then(x=>x.length),64);
assert.equal(topicKey(JSON.stringify(['gu','p',0,'Title',0])).title,'Title');assert.equal(topicKey(JSON.stringify(['gu','p',0,'Title',-1])),null);
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
const store=storage();const state={progress:{'p-0':'read'},bookmarks:{},upscReadChaps:{},customNotes:{privateText:'not uploaded'},darkMode:false,fontSize:'md'};
const saveState=()=>store.setItem('political_world_pw_v6',JSON.stringify(state));saveState();store.setItem('college-buddy-private','attendance');store.setItem('pw_study_calendar_pins_v1','keep-private');const bridge=items=>applyStudyItems(items,{state,storage:store,saveState,applyTheme:()=>{},updateUI:()=>{}});
let writes=0,listener=null,closed=false,notified=[];
const provider={read:async()=>[{...completed,deleted:true,revision:2}],listen:(fn)=>{listener=fn;return()=>closed=true},write:async(i,expected)=>{writes++;return {...i,revision:expected+1};}};
const engine=createStudySync({storage:store,provider,uid:'synthetic-A',scope:['progress'],bridge,notify:v=>notified.push(v)});
assert.equal(writes,0);assert.equal(activeEnrollment(store),null);assert.deepEqual(await engine.review(),{local:1,cloud:1,conflicts:1,resuming:0});assert.equal(writes,0);
await engine.enable();await new Promise(r=>setTimeout(r,10));assert.equal(writes,0);assert.equal(notified.at(-1).conflicts.length,1);assert.equal(state.progress['p-0'],'read');assert.equal(activeEnrollment(store).uid,'synthetic-A');
engine.resolve(identity(completed),'cloud');assert.equal(state.progress['p-0'],'unread');assert.equal(state.customNotes.privateText,'not uploaded');
listener([{...completed,deleted:false,revision:3}]);assert.equal(state.progress['p-0'],'read');engine.stop();assert(closed);assert.equal(activeEnrollment(store),null);assert.equal(state.progress['p-0'],'read');assert.equal(store.getItem('college-buddy-private'),'attendance');assert.equal(store.getItem('pw_study_calendar_pins_v1'),'keep-private');
console.log('PASS consent review no writes, tombstone conflict, explicit choice, listener update, guest restore, unrelated keys intact');
// Device-local edits are pending offline. Stopping keeps the journal; no remote write.
// A second independently enrolled device encounters an explicit conflict after the
// first device changes the same record; stale expected revisions cannot overwrite.
const mk=(uid)=>{
 const mem=storage(), st={progress:{},bookmarks:{},upscReadChaps:{},customNotes:{secret:'x'},fontSize:'md',darkMode:false};
 const save=()=>mem.setItem('political_world_pw_v6',JSON.stringify(st));save();
 const apply=items=>applyStudyItems(items,{state:st,storage:mem,saveState:save,applyTheme:()=>{},updateUI:()=>{}});
 return {mem,st,save,apply,uid};
};
let currentRemote=null,subs=[];let offline=false;
const sharedProvider=()=>({read:async()=>currentRemote?[currentRemote]:[],listen:f=>{subs.push(f);return()=>{subs=subs.filter(x=>x!==f)}},write:async(i,expected)=>{
 if(offline)throw Error('offline');const rev=currentRemote?.revision||0;
 if(expected!==rev)throw Object.assign(Error('conflict'),{code:'PW_CONFLICT',remote:currentRemote});
 currentRemote={...i,revision:rev+1};return currentRemote;
}});
const d1=mk('same-user'),d2=mk('same-user');d1.st.progress['p-0']='read';d1.save();
const notices=[];const make=d=>createStudySync({storage:d.mem,provider:sharedProvider(),uid:d.uid,scope:['progress'],bridge:d.apply,notify:v=>notices.push(v)});
const e1=make(d1),e2=make(d2);await e1.review();await e1.enable();await new Promise(r=>setTimeout(r,30));assert.equal(currentRemote.revision,1);
await e2.review();await e2.enable();assert.equal(d2.st.progress['p-0'],'read');
offline=true;d2.st.progress['p-0']='unread';d2.save();await new Promise(r=>setTimeout(r,3100));assert(notices.some(x=>x.status==='offline'&&x.pending===1));assert.equal(currentRemote.deleted,false);
offline=false;currentRemote={...currentRemote,revision:2,deleted:false};for(const f of subs)f([currentRemote]);assert(notices.some(x=>x.conflicts.length===1));assert.equal(d2.st.progress['p-0'],'unread');
e2.resolve(identity(completed),'device');await new Promise(r=>setTimeout(r,30));assert.equal(currentRemote.deleted,true);assert.equal(currentRemote.revision,3);
e1.stop();e2.stop();assert.equal(d1.st.progress['p-0'],'read');assert.notEqual(d2.st.progress['p-0'],'read');console.log('PASS two synthetic devices, offline pending, CAS revision conflict, explicit resolution, guest restore');
const d3=mk('pending-user');d3.st.progress['q-0']='read';d3.save();
offline=true;currentRemote=null;const e3=make(d3);await e3.review();await e3.enable();await new Promise(r=>setTimeout(r,30));e3.stop();assert.equal(d3.st.progress['q-0'],'read');assert.equal(activeEnrollment(d3.mem),null);
d3.st.progress['guest-0']='read';d3.save();const e4=make(d3);const review=await e4.review();assert.equal(review.resuming,1);
const wrongScope=createStudySync({storage:d3.mem,provider:sharedProvider(),uid:d3.uid,scope:['bookmark'],bridge:d3.apply});await assert.rejects(wrongScope.review(),/PW_SYNC_PREVIOUS_SCOPE/);
await e4.enable();assert.notEqual(d3.st.progress['guest-0'],'read');offline=false;await new Promise(r=>setTimeout(r,3100));assert.equal(currentRemote.key,'q-0');assert.equal(currentRemote.revision,1);e4.stop();assert.equal(d3.st.progress['guest-0'],'read');console.log('PASS preserved offline pending across stop and same-account explicit re-enrollment; scope change rejected; guest restored');

// Deferred write race: newer device edit and remote snapshot arrive while stale write is pending.
// Both late conflict and successful old acknowledgements must preserve the newer edit/revision.
const defer=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return{promise,resolve,reject}};
for(const result of ['late-conflict','late-success']){
 const d=mk('race-'+result);d.st.progress['race-0']='read';d.save();const delayed=defer();let listen,attempt=0,expectedOnResolve=null,seen=[];
 const remoteLatest={kind:'progress',key:'race-0',value:true,deleted:false,revision:3};
 const p={read:async()=>[],listen:f=>{listen=f;return()=>{}},write:async(item,expected)=>{attempt++;if(attempt===1)return delayed.promise;expectedOnResolve=expected;return {...item,revision:expected+1}}};
 const eng=createStudySync({storage:d.mem,provider:p,uid:d.uid,scope:['progress'],bridge:d.apply,notify:v=>seen.push(v)});
 await eng.enable();await new Promise(r=>setTimeout(r,10));assert.equal(attempt,1);
 d.st.progress['race-0']='unread';d.save();listen([remoteLatest]);
 const before=seen.at(-1).conflicts[0][1];assert.equal(before.local.deleted,true);assert.equal(before.remote.revision,3);
 if(result==='late-conflict')delayed.reject(Object.assign(Error('conflict'),{code:'PW_CONFLICT',remote:{...remoteLatest,revision:1}}));
 else delayed.resolve({...remoteLatest,revision:1});
 await new Promise(r=>setTimeout(r,15));
 const journal=JSON.parse(d.mem.getItem('pw_study_sync_account_v1:'+d.uid));
 assert.equal(journal.conflicts[0][1].local.deleted,true,'newer local p2 retained');
 assert.equal(journal.conflicts[0][1].remote.revision,3,'freshest remote revision retained');
 assert.equal(journal.remote[0].revision,3,'older result cannot regress observed revision');
 eng.resolve(identity(remoteLatest),'device');await new Promise(r=>setTimeout(r,15));assert.equal(expectedOnResolve,3,'device choice uses freshest revision');
 eng.stop();assert.equal(activeEnrollment(d.mem),null);assert.equal(d.st.progress['race-0'],'read','guest restored after stop');
 console.log('PASS '+result+' preserves p2 conflict, remote rev3, explicit resolve and guest restore');
}
// A previously synced course can disappear from the new syllabus catalogue;
// stale account value must remain isolated without deleting unrelated guest records.
const retired=mk('retired-catalogue');
retired.st.progress={'old-course-0':'read','unrelated-guest-0':'read'};retired.save();
const retiredItem={kind:'progress',key:'old-course-0',value:true,deleted:false};
retired.mem.setItem('pw_study_sync_active_v1',JSON.stringify({uid:retired.uid,scope:['progress']}));
retired.mem.setItem('pw_study_sync_account_v1:'+retired.uid,JSON.stringify({scope:['progress'],guest:[],last:[retiredItem],remote:[retiredItem],pending:[],conflicts:[]}));
restoreEnrollment(retired.mem,retired.apply,()=>false);
assert.equal(retired.st.progress['old-course-0'],'unread');assert.equal(retired.st.progress['unrelated-guest-0'],'read');
assert.equal(activeEnrollment(retired.mem),null);assert(retired.mem.getItem('pw_study_sync_account_v1:'+retired.uid));
console.log('PASS retired synced catalogue key restored to guest without touching unrelated guest records or account journal');
