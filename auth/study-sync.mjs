import {snapshot} from './snapshot.mjs';
import {KINDS,itemsFromSnapshot,identity,changes,firstMerge,decidePending,revisionOf,same,validItem,topicKey} from './sync-model.mjs';
export const ACTIVE='pw_study_sync_active_v1';
const prefix='pw_study_sync_account_v1:';
const keyFor=uid=>prefix+uid;
const parse=(storage,key)=>{const raw=storage.getItem(key);return raw===null?null:JSON.parse(raw);};
const map=rows=>new Map(rows.map(r=>[identity(r),r]));
const arr=m=>[...m.values()];
const entries=m=>[...m.entries()];
const freshest=(a,b)=>revisionOf(a)>=revisionOf(b)?a:b;
const getScope=(storage,uid)=>parse(storage,keyFor(uid));
const unfinished=d=>d&&(d.pending?.length||d.conflicts?.length);
const validScope=s=>Array.isArray(s)&&s.length&&s.every(k=>KINDS.includes(k));
function readLocal(storage,scope,allowed=()=>true){return new Map([...itemsFromSnapshot(snapshot(storage),scope)].filter(([,i])=>allowed(i)));}
export function activeEnrollment(storage){try{const a=parse(storage,ACTIVE);return a&&typeof a.uid==='string'&&validScope(a.scope)?a:null;}catch{return null;}}
// Only apply allowlisted selected item values; never replace the whole study state.
export function applyStudyItems(items,{state,storage,saveState,applyTheme,updateUI}){
 const saved=JSON.parse(storage.getItem('pw_saved_topics_v1')||'{}');if(!saved||typeof saved!=='object'||Array.isArray(saved))throw new Error('PW_LOCAL_SAVED_TOPICS_INVALID');
 for(const i of items){
  if(!validItem(i))throw new Error('PW_INVALID_LOCAL_ITEM');
  if(i.kind==='savedTopic'){if(i.deleted)delete saved[i.key];else if(!saved[i.key])saved[i.key]={...topicKey(i.key),createdAt:Date.now()};continue;}
  if(i.kind==='pref'){if(!i.deleted)state[i.key]=i.value;continue;}
  const prop={progress:'progress',bookmark:'bookmarks',psir:'upscReadChaps'}[i.kind];
  const target=state[prop]??=(Object.create(null));
  if(i.deleted){if(i.kind==='progress')target[i.key]='unread';else delete target[i.key];}
  else target[i.key]=i.kind==='progress'?'read':true;
 }
 storage.setItem('pw_saved_topics_v1',JSON.stringify(saved));saveState();applyTheme();updateUI();
}
export function createStudySync({storage,provider,uid,scope,bridge,notify=()=>{},isCurrent=()=>true,isAllowed=()=>true}){
 if(!validScope(scope)||typeof uid!=='string')throw new Error('PW_INVALID_SCOPE');
 let active=false,closed=false,working=false,unsubscribe=null,timer=null,remote=new Map(),last=new Map(),pending=new Map(),conflicts=new Map(),guest=null;
 const check=()=>{if(closed||!isCurrent())throw new Error('PW_ACCOUNT_CHANGED');};
 const save=()=>{check();const payload=JSON.stringify({scope,guest,last:arr(last),pending:entries(pending),conflicts:entries(conflicts),remote:arr(remote)});if(new TextEncoder().encode(payload).length>1_500_000)throw new Error('PW_SYNC_LOCAL_LIMIT');storage.setItem(keyFor(uid),payload);};
 const report=(status='ready')=>notify({status,pending:pending.size,conflicts:entries(conflicts)});
 const apply=items=>{check();if(items.length)bridge(items);last=readLocal(storage,scope,isAllowed);};
 function collect(){check();const now=readLocal(storage,scope,isAllowed);for(const[k,item]of changes(last,now)){
   if(conflicts.has(k)){const c=conflicts.get(k);conflicts.set(k,{local:item,remote:c.remote});continue;}
   const old=pending.get(k);pending.set(k,{item,expected:old?.expected??revisionOf(remote.get(k))});
 }last=now;save();}
 function incoming(rows){check();collect();const next=map(rows.filter(isAllowed)),download=[];
   // Server snapshots can arrive before an in-flight transaction acknowledgement. Keep the newest revision.
   for(const[k,known]of remote)if(revisionOf(known)>revisionOf(next.get(k)))next.set(k,known);
   for(const[k,v]of next){const prev=remote.get(k),p=pending.get(k),c=conflicts.get(k);if(!scope.includes(v.kind))continue;
    if(p){const decision=decidePending(p,v);if(decision==='settled')pending.delete(k);else if(decision==='conflict'){pending.delete(k);conflicts.set(k,{local:p.item,remote:v});}continue;}
    if(c){conflicts.set(k,{local:c.local,remote:v});continue;}
    if(!prev||prev.revision!==v.revision)download.push(v);
   }
   remote=next;apply(download);save();report();void flush();
 }
 async function flush(){
  if(!active||working||closed||!isCurrent())return;working=true;
  try{collect();for(const[k,p]of [...pending]){check();try{
   const committed=await provider.write(p.item,p.expected);check();collect();
   const latest=freshest(committed,remote.get(k));if(latest)remote.set(k,latest);
   const desired=pending.get(k),conflict=conflicts.get(k);
   if(conflict){conflicts.set(k,{local:conflict.local,remote:freshest(latest,conflict.remote)});}
   else if(desired){
     if(same(desired.item,latest))pending.delete(k);
     else if(revisionOf(latest)>revisionOf(committed)){pending.delete(k);conflicts.set(k,{local:desired.item,remote:latest});}
     else if(desired===p)pending.delete(k);else desired.expected=committed.revision;
   }
   save();
  }catch(e){check();if(e?.code==='PW_CONFLICT'){
    // Do not overwrite an edit collected while this older transaction was in flight.
    collect();const conflict=conflicts.get(k),desired=pending.get(k)?.item||conflict?.local||p.item;
    const latest=freshest(freshest(remote.get(k),e.remote),conflict?.remote);pending.delete(k);
    if(same(desired,latest))conflicts.delete(k);else conflicts.set(k,{local:desired,remote:latest||null});
    if(latest)remote.set(k,latest);save();
   }else{report('offline');return;}}}report();
  }catch(e){if(!closed&&isCurrent())report('error');}finally{working=false;}
 }
 function start(){check();save();storage.setItem(ACTIVE,JSON.stringify({uid,scope}));active=true;unsubscribe=provider.listen(rows=>{if(!closed&&isCurrent())try{incoming(rows)}catch{report('error');}},()=>report('offline'));timer=setInterval(()=>void flush(),3000);void flush();}
 return {
   async review(){check();const rows=await provider.read();check();remote=map(rows.filter(r=>scope.includes(r.kind)&&isAllowed(r)));const local=readLocal(storage,scope,isAllowed);if(local.size+remote.size>5000)throw new Error('PW_SYNC_LOCAL_LIMIT');const existing=getScope(storage,uid);if(unfinished(existing)&&JSON.stringify(existing.scope)!==JSON.stringify(scope))throw new Error('PW_SYNC_PREVIOUS_SCOPE');return {local:local.size,cloud:remote.size,conflicts:firstMerge(local,remote).conflicts.size,resuming:unfinished(existing)?existing.pending.length+existing.conflicts.length:0};},
   async enable(){check();const rows=await provider.read();check();remote=map(rows.filter(r=>scope.includes(r.kind)&&isAllowed(r)));const local=readLocal(storage,scope,isAllowed);if(local.size+remote.size>5000)throw new Error('PW_SYNC_LOCAL_LIMIT');guest=arr(local);const existing=getScope(storage,uid);if(unfinished(existing)){if(JSON.stringify(existing.scope)!==JSON.stringify(scope))throw new Error('PW_SYNC_PREVIOUS_SCOPE');const fresh=remote;remote=map(existing.remote);pending=new Map(existing.pending);conflicts=new Map(existing.conflicts);last=map(existing.last);save();try{bridge(arr(changes(local,last)));last=readLocal(storage,scope,isAllowed);start();incoming(arr(fresh));return;}catch(e){const now=readLocal(storage,scope,isAllowed);bridge(arr(changes(now,local)));storage.removeItem(ACTIVE);throw e;}}const plan=firstMerge(local,remote);pending=plan.upload;conflicts=plan.conflicts;last=local;save();try{apply(arr(plan.download));start();}catch(e){const now=readLocal(storage,scope,isAllowed);bridge(arr(changes(now,local)));storage.removeItem(ACTIVE);throw e;}},
   async resume(){check();const data=getScope(storage,uid);if(!data||JSON.stringify(data.scope)!==JSON.stringify(scope))throw new Error('PW_SYNC_REVIEW_REQUIRED');guest=data.guest;last=map(data.last);remote=map(data.remote);pending=new Map(data.pending);conflicts=new Map(data.conflicts);collect();start();},
   resolve(k,choice){check();const c=conflicts.get(k);if(!c||!['device','cloud'].includes(choice))return;if(choice==='device')pending.set(k,{item:c.local,expected:revisionOf(c.remote)});else if(c.remote)apply([c.remote]);else apply([{...c.local,deleted:true}]);conflicts.delete(k);save();report();void flush();},
   stop({restore=true}={}){if(closed)return;if(active&&isCurrent())collect();closed=true;active=false;unsubscribe?.();clearInterval(timer);
     if(restore&&guest){const now=readLocal(storage,scope,isAllowed),before=map(guest);bridge(arr(changes(now,before)));storage.removeItem(ACTIVE);}report('stopped');
   }
 };
}
export function restoreEnrollment(storage,bridge,isAllowed=()=>true){
 const a=activeEnrollment(storage);if(!a)return;
 const previous=getScope(storage,a.uid);if(!previous||!Array.isArray(previous.guest))throw new Error('PW_SYNC_RESTORE_UNAVAILABLE');
 // A former synced item may have disappeared from a new syllabus/catalogue. The
 // enrollment's own validated history still identifies that item as account-scoped;
 // unrelated unknown guest items remain untouched.
 const tracked=new Set([...(Array.isArray(previous.last)?previous.last:[]),...previous.guest,...(Array.isArray(previous.remote)?previous.remote:[])].filter(validItem).map(identity));
 const now=readLocal(storage,a.scope,i=>isAllowed(i)||tracked.has(identity(i))),guest=map(previous.guest);bridge(arr(changes(now,guest)));storage.removeItem(ACTIVE);
}
