// No network or storage access here. All imported values must pass a strict allowlist.
export const KINDS=Object.freeze(['progress','bookmark','savedTopic','psir','pref']);
const safeId=k=>typeof k==='string'&&k.length>0&&k.length<=250&&/^[A-Za-z0-9_.:()\-]+$/.test(k)&&!['__proto__','prototype','constructor'].includes(k);
export function topicKey(key){
  try{
    if(typeof key!=='string'||key.length>512)return null;
    const a=JSON.parse(key);if(!Array.isArray(a)||a.length!==5)return null;
    const [campus,code,unitIdx,title,resource]=a;
    if(!safeId(campus)||!safeId(code)||!Number.isInteger(unitIdx)||unitIdx<0||unitIdx>100||typeof title!=='string'||title.length>240||!Number.isInteger(resource)||resource<0||resource>1000||JSON.stringify(a)!==key)return null;
    return {campus,code,unitIdx,title,resource};
  }catch{return null;}
}
export function validItem(item){
  if(!item||!KINDS.includes(item.kind)||typeof item.deleted!=='boolean')return false;
  const {kind,key,value}=item;
  if(kind==='pref')return key==='darkMode'?typeof value==='boolean':key==='fontSize'&&['sm','md','lg'].includes(value);
  return value===true&&(kind==='savedTopic'?!!topicKey(key):safeId(key));
}
export const identity=i=>JSON.stringify([i.kind,i.key]);
export const same=(a,b)=>!!a&&!!b&&a.kind===b.kind&&a.key===b.key&&a.value===b.value&&a.deleted===b.deleted;
export function itemsFromSnapshot(s,selected=KINDS){
  const rows=[];
  const add=(kind,key,value=true)=>{const item={kind,key,value,deleted:false};if(selected.includes(kind)&&validItem(item))rows.push(item);};
  for(const [kind,k] of [['progress','progress'],['bookmark','bookmarks'],['savedTopic','savedTopics'],['psir','psir']])for(const id of s[k]||[])add(kind,id);
  for(const [key,value] of Object.entries(s.preferences||{}))add('pref',key,value);
  return new Map(rows.map(i=>[identity(i),i]));
}
export function changes(before,after){
  const out=new Map();
  for(const [k,v] of after)if(!same(before.get(k),v))out.set(k,v);
  for(const [k,v] of before)if(!after.has(k))out.set(k,{...v,deleted:true});
  return out;
}
// Explicit first review: cloud-only items download, device-only items upload;
// collisions including cloud tombstones must be resolved by the user.
export function firstMerge(local,remote){
  const upload=new Map(),download=new Map(),conflicts=new Map();
  for(const [k,r] of remote){const l=local.get(k);if(!l){download.set(k,r);continue;}if(!same(l,r))conflicts.set(k,{local:l,remote:r});}
  for(const [k,l] of local)if(!remote.has(k))upload.set(k,{item:l,expected:0});
  return {upload,download,conflicts};
}
export function revisionOf(r){return r?.revision||0;}
export function decidePending(pending,remote){
  if(same(pending.item,remote))return 'settled';
  return pending.expected===revisionOf(remote)?'write':'conflict';
}
export async function itemId(i){
  if(!validItem(i))throw new Error('Invalid study item');
  const bytes=new TextEncoder().encode(identity(i));return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
}
