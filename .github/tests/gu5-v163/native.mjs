import {execFileSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import crypto from 'node:crypto';import assert from 'node:assert/strict';import {pathToFileURL} from 'node:url';
const sha=x=>crypto.createHash('sha256').update(x).digest('hex'),pack=x=>Buffer.from(JSON.stringify(x));
export async function verifyGU5(root){
 const read=f=>fs.readFileSync(path.join(root,f)),parse=f=>JSON.parse(read(f)),ledger=parse('.github/tests/gu5-v163/ledger.json'),dir='data/mcq/',gdir=dir+'gu-practice/';
 const current=parse(dir+'manifest.json'),duq=parse('.github/tests/du-practice-v166/ledger.json'),g=parse(gdir+'manifest.json');
 assert.equal(sha(read(dir+'manifest.json')),duq.globalAfter);
 for(const [f,d] of Object.entries(duq.addedFiles))assert.equal(sha(read(f)),d,f);
 assert.equal(current.chunks.length,duq.oldChunks+8);assert.equal(current.indexFiles.length,duq.oldIndexFiles+8);
 const m=JSON.parse(JSON.stringify(current));m.chunks=m.chunks.slice(0,duq.oldChunks);m.indexFiles=m.indexFiles.slice(0,duq.oldIndexFiles);
 for(const k of ['total','indexCount','newQuestions'])m[k]-=duq.addedCount;m.version-=2;
 for(const k of duq.phaseKeys){assert.equal(m[k],100);delete m[k]}
 assert.equal(sha(pack(m)),duq.globalBefore);assert.equal(sha(pack(m)),ledger.globalAfter);assert.equal(sha(read(gdir+'manifest.json')),ledger.guAfter);
 assert.equal(m.total,9735);assert.equal(m.indexCount,9735);assert.equal(m[ledger.phaseKey],500);assert.equal(g.mcq.length,4001);assert.equal(g.writtenIndex.length,400);
 for(const [f,sha256] of Object.entries(ledger.addedFiles))assert.equal(sha(read(f)),sha256,f);
 for(const [f,l] of Object.entries(ledger.versionFiles)){const previous=execFileSync('python3',[path.join(root,'.github/tests/campus-content/restore-v163.py'),root,'--output',f==='index.html'?'index':'sw'],{maxBuffer:16*1024*1024});assert.equal(sha(previous),l.after);}
 let all=[],byId=new Map(),idChunk=new Map();for(let i=0;i<m.chunks.length;i++){const c=m.chunks[i],batch=c.files.flatMap(f=>parse(dir+f));assert.equal(batch.length,c.count);assert.equal(sha(pack(batch)).slice(0,16),c.sha256);c.files.forEach((f,j)=>assert.equal(read(dir+f).length,c.partBytes[j]));for(const q of batch){assert(!byId.has(q.id));byId.set(q.id,q);idChunk.set(q.id,i)}all.push(...batch)}
 const index=m.indexFiles.flatMap(f=>parse(dir+f));assert.equal(index.length,9735);assert.equal(all.length,9735);assert.equal(new Set(index.map(x=>x.id)).size,9735);assert(index.every(x=>idChunk.get(x.id)===x.chunk));
 const old=all.slice(0,9235),added=all.slice(9235);assert.equal(sha(pack(old)),ledger.priorRowsSHA);assert.equal(sha(pack(added)),ledger.rowsSHA);assert.equal(added.length,500);assert(added.every(q=>q.sem===5&&q.university==='gu'&&q.verified==='source-referenced'));
 const ids=new Set(added.map(q=>q.id)),g5=g.mcq.slice(3501);assert.equal(sha(pack(g5)),ledger.addedGuIndexSHA);assert.equal(g5.length,500);assert(g5.every(q=>ids.has(q.id)));assert.equal(g.mcq.filter(q=>q.sem===5).length,500);
 for(const e of g5){const q=byId.get(e.id);for(const k of ['paperCode','sem','unitIdx','topicIdx'])assert.equal(e[k],q[k]);assert.equal(e.chunk,m.chunks[idChunk.get(e.id)].file)}
 for(const sem of [1,2,3,4,5,6,8])assert.equal(g.mcq.filter(q=>q.sem===sem).length,500);assert.equal(g.mcq.filter(q=>q.sem===7).length,501);assert.equal(g.writtenIndex.filter(q=>q.sem===7).length,400);
 assert.deepEqual([0,1,2,3].map(i=>added.filter(q=>q.ans===i).length),[125,125,125,125]);assert.equal(new Set(added.map(q=>q.paperCode+':'+q.unitIdx+':'+q.topicIdx)).size,39);
 assert.equal(added.filter(q=>q.paperCode==='POL050204').length,160);assert.equal(added.filter(q=>q.paperCode==='POL050304').length,165);assert.equal(added.filter(q=>q.paperCode==='GU2026::COMP').length,175);
 // Deterministically reverse only the reviewed 20 new chunks, 20 index parts, 500 GU entries and version counters.
 const prior=JSON.parse(JSON.stringify(m));assert.equal(prior.chunks.length,ledger.oldChunks+20);assert.equal(prior.indexFiles.length,ledger.oldIndexFiles+20);prior.chunks=prior.chunks.slice(0,ledger.oldChunks);prior.indexFiles=prior.indexFiles.slice(0,ledger.oldIndexFiles);prior.total-=500;prior.indexCount-=500;prior.newQuestions-=500;prior.version--;delete prior[ledger.phaseKey];assert.equal(sha(pack(prior)),ledger.globalBefore);
 const pg=JSON.parse(JSON.stringify(g));pg.mcq=pg.mcq.slice(0,ledger.oldGuMcq);assert.equal(sha(pack(pg)),ledger.guBefore);
 const core=read('app-core-v65.js').toString(),prefix='const GU_PAPERS = ',i=core.indexOf(prefix)+prefix.length,papers=JSON.parse(core.slice(i,core.indexOf(';\n',i)));
 const mod=await import(pathToFileURL(path.join(root,gdir,'ui.mjs')).href),cat=mod.validateIndex(g,papers);assert.equal(cat.entries.length,4401);
 const filter={sem:'5',paper:'',unit:'',topic:'',kind:'mcq',marks:'all'},pool=mod.selectPool(cat.entries,filter);assert.equal(pool.length,500);assert(pool.every(e=>ids.has(e.id)));
 for(const [paper,count] of [['POL050204',160],['POL050304',165],['GU2026::COMP',175]]){
   assert.equal(mod.selectPool(cat.entries,{...filter,paper}).length,count);
   const p=cat.byCode.get(paper);for(let u=0;u<p.units.length;u++)for(let t=0;t<p.units[u].topics.length;t++){const matches=mod.selectPool(cat.entries,{...filter,paper,unit:String(u),topic:String(t)});assert(matches.length>0);assert(matches.every(e=>e.paperCode===paper&&e.unitIdx===u&&e.topicIdx===t))}
 }
 assert.equal(mod.selectPool(cat.entries,{...filter,kind:'written'}).length,0);assert.equal(mod.selectPool(cat.entries,{...filter,paper:'POL070104'}).length,0);
 const selected=mod.choose(pool,500,'ordered'),firstChunk=dir+g5[0].chunk;let reject=true,requests=[];let fetcher=async f=>{requests.push(f);return f===firstChunk&&reject?{ok:false,status:503}:{ok:true,json:async()=>parse(f)}};
 await assert.rejects(mod.loadSelected(selected,cat,fetcher),/not available/);reject=false;const items=await mod.loadSelected(selected,cat,fetcher);assert.equal(items.length,500);assert(!requests.some(f=>f.includes('written-')));
 for(const item of items){const q=byId.get(item.id);assert.equal(item.q,q.q);assert.deepEqual(item.opts,q.opts);assert.equal(item.ans,q.ans);assert.equal(item.explanation,q.exp);assert.equal(item.sourceRef,q.sourceRef)}
 const session={sem:5,items,answers:Object.fromEntries(items.map(q=>[q.id,q.ans])),flags:{},done:false};assert.equal(mod.summarize(session).correct,500);
 assert.equal(mod.summarize({...session,answers:Object.fromEntries(items.map(q=>[q.id,(q.ans+1)%4]))}).correct,0);
 assert.throws(()=>mod.printHtml(session,true),/Submit/);const paper=mod.printHtml(session,false),key=mod.printHtml({...session,done:true},true);assert(!paper.includes('Correct option:'));assert(!paper.includes('Explanation / marking guidance:'));assert.equal((key.match(/Correct option:/g)||[]).length,500);assert.equal((key.match(/Explanation \/ marking guidance:/g)||[]).length,500);
 const slice=(a,b)=>{const i=core.indexOf(a),j=core.indexOf(b,i);assert(i>=0&&j>i,a);return core.slice(i,j)},ctx={manifest:null,chunkCache:{},loadError:null,ui:{scope:'sem:5',difficulty:'mixed'},fetch:null};
 let globalRequests=[],error=true;ctx.fetch=async f=>{globalRequests.push(f);return f===firstChunk&&error?{ok:false,status:503}:{ok:true,json:async()=>f===dir+'manifest.json'?JSON.parse(JSON.stringify(m)):parse(f)}};
 vm.createContext(ctx);vm.runInContext(slice('function hashStr(s)','function todayIST(')+slice('function nextSlice(','// Latest completed answer')+slice('function sessionSummary(','function objectRecord('),ctx);
 const cm=await ctx.loadManifest();assert.equal(cm.total,9735);assert(!globalRequests.some(f=>/chunk-/.test(f)));const scope=Array.from(ctx.scopeIds());assert([...ids].every(id=>scope.includes(id)));
 await assert.rejects(ctx.loadQuestions([...ids]),/503/);error=false;const got=await ctx.loadQuestions([...ids]);assert.equal(sha(pack(got)),ledger.rowsSHA);assert.equal((await ctx.loadQuestions(cm.index.map(x=>x.id))).length,9735);
 const before=globalRequests.length;await ctx.loadQuestions([...ids]);assert.equal(globalRequests.length,before);
 let progress=null,seen=new Set();for(let i=0;i<20;i++){const r=ctx.nextSlice([...ids],ctx.scopeKey(),progress,'2026-12-28',25);assert.equal(r.ids.length,25);assert(r.ids.every(x=>!seen.has(x)));r.ids.forEach(x=>seen.add(x));assert.deepEqual(Array.from(ctx.nextSlice([...ids],ctx.scopeKey(),r.progress,'2026-12-28',25).ids),Array.from(r.ids));progress=r.progress;progress.consumed=true}assert.equal(seen.size,500);
 const shuffled=got.map(q=>({...q,...ctx.shuffledOpts(q,'GU5-v163')}));assert.equal(ctx.sessionSummary({items:shuffled,answers:Object.fromEntries(shuffled.map(q=>[q.id,q.ans])),done:true}).correct,500);
 assert.equal(ctx.sessionSummary({items:shuffled,answers:Object.fromEntries(shuffled.map(q=>[q.id,(q.ans+1)%4])),done:true}).correct,0);
 // Run actual worker's reading handler using an isolated simulated CacheStorage/network. No real student state.
 const handlers={},stores=new Map(),base='https://example.test/political-world/',url=k=>typeof k==='string'?k:k.url;
 const getStore=async name=>{if(!stores.has(name))stores.set(name,new Map());const s=stores.get(name);return {put:async(k,r)=>s.set(url(k),r.clone()),match:async k=>s.get(url(k))?.clone()}};
 const caches={open:getStore,match:async(k,{cacheName}={})=>{const c=await getStore(cacheName);return c.match(k)}};let offline=false;
 const network=async req=>{if(offline)throw Error('offline');try{const rel=new URL(req.url).pathname.slice(new URL(base).pathname.length);const response=new Response(read(rel),{headers:{'Content-Type':'application/json'}});Object.defineProperty(response,'type',{value:'basic'});return response}catch(e){console.error('simulated network error',req.url,e);throw e}};
 const swctx={self:{registration:{scope:base},location:{origin:new URL(base).origin},addEventListener:(k,v)=>handlers[k]=v},caches,fetch:network,URL,Request,Response,setTimeout,clearTimeout};vm.createContext(swctx);vm.runInContext(read('sw.js').toString(),swctx);
 const swFetch=async f=>{let response,promises=[];handlers.fetch({request:new Request(new URL(f,base)),respondWith:p=>response=p,waitUntil:p=>promises.push(p)});assert(response);let r=await response;await Promise.all(promises);return r};
 const targets=[gdir+'manifest.json',dir+'manifest.json',...m.chunks.slice(197).flatMap(c=>c.files.map(f=>dir+f))];for(const f of targets){const r=await swFetch(f);assert(r.ok,f+" "+r.status);assert.equal(sha(Buffer.from(await r.arrayBuffer())),sha(read(f)))}
 offline=true;const warmed=await mod.loadSelected(selected,cat,swFetch);assert.equal(warmed.length,500);assert.equal(mod.summarize({...session,items:warmed}).correct,500);
 const cold=await swFetch(dir+'chunk-does-not-exist.json');assert.equal(cold.status,503);
 console.log('PASS GU5 v163 500 exact source questions, 39 slots, 25x20 disjoint rotations, 125/key, global9735 + GU4001/400, both historical manifests reversed exactly, native lazy/retry/cache, print-gate, actual SW handler simulated warm/cold offline.');
 return prior;
}
