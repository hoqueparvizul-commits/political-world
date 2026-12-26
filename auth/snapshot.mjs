// Read-only allowlist for explicit, future sync consent. Never reads other-app keys.
const KEY='political_world_pw_v6', TOPICS='pw_saved_topics_v1';
function read(storage,key){try{return JSON.parse(storage.getItem(key)||'{}')||{};}catch{return {};}}
const safeId=k=>typeof k==='string'&&k.length<=250&&!['__proto__','prototype','constructor'].includes(k)&&/^[A-Za-z0-9_.:()\-]+$/.test(k);
function ids(o,accept){return Object.keys(o||{}).filter(k=>safeId(k)&&accept(o[k])).sort().slice(0,10000);}
export function snapshot(storage){
  const state=read(storage,KEY), topics=read(storage,TOPICS), savedTopics=[];
  for(const [id,v] of Object.entries(topics)){
    if(!v||!safeId(v.campus)||!safeId(v.code)||!Number.isInteger(v.unitIdx)||v.unitIdx<0||v.unitIdx>100||
       typeof v.title!=='string'||v.title.length>240||!Number.isInteger(v.resource||0)||v.resource<0||v.resource>1000)continue;
    if(id!==JSON.stringify([v.campus,v.code,v.unitIdx,v.title,v.resource||0]))continue;
    savedTopics.push(id);
  }
  const preferences={};
  if(typeof state.darkMode==='boolean')preferences.darkMode=state.darkMode;
  if(['sm','md','lg'].includes(state.fontSize))preferences.fontSize=state.fontSize;
  return {progress:ids(state.progress,v=>v==='read'),bookmarks:ids(state.bookmarks,v=>v===true),psir:ids(state.upscReadChaps,v=>v===true),savedTopics:savedTopics.sort().slice(0,10000),preferences};
}
