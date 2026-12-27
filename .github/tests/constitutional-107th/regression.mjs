// Repeat exact release-scoped authored-correction guarantees against the native app loaders.
// No live network, authentication or private student data.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const root=path.resolve(process.argv[2]||'.'),ledger=JSON.parse(fs.readFileSync(new URL('./ledger.json',import.meta.url)));
const read=f=>fs.readFileSync(path.join(root,f)),parse=f=>JSON.parse(read(f)),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const pack=x=>Buffer.from(JSON.stringify(x)),core=read('app-core-v65.js').toString();
const n=ledger.notes,p=ledger.practice;
// Reverse the exact reviewed reader route patch before the two existing legal and notice-link proofs.
const reader=parse('.github/tests/v162-reader-route/reversal.json');
const restore=output=>execFileSync('python3',[path.join(root,'.github/tests/campus-content/restore-v163.py'),root,'--output',output],{maxBuffer:16*1024*1024});
const restored=restore('core');assert.equal(sha(restored),reader.candidateSHA);
let proofCore=restored.toString();
for(const change of [...reader.replacements].reverse()){
 assert.equal(proofCore.split(change.new).length,2);assert(!proofCore.includes(change.old));
 proofCore=proofCore.replace(change.new,change.old);
}
assert.equal(sha(Buffer.from(proofCore)),reader.baseSHA);
assert.equal(reader.baseSHA,'f4fe46cf7514ff74040e3b13ec02d22afa27614f318ca18bbf030305d1cb3eb0');
assert.equal(proofCore.split(n.coreReplacement.new).length,2);assert(!proofCore.includes(n.coreReplacement.old));
const noticeBefore="    if(u.protocol==='https:'&&!u.username&&!u.password&&allowed.some(h=>u.hostname===h||u.hostname.endsWith('.'+h)))return u.href;\n";
const noticeAfter="    // GU publishes affiliated-college notices on a university-managed Google Sites directory.\n    // Signed GU circulars are also mirrored by the affiliated West Guwahati Commerce College.\n    // Permit only these reviewed exact HTTPS URLs, not a new broad domain.\n    const verifiedGuMirrors=[\n      'https://sites.google.com/a/gauhati.ac.in/notifications/college/examination',\n      'https://westguwahaticommercecollege.ac.in/upload/notice/1798268227.pdf',\n      'https://westguwahaticommercecollege.ac.in/upload/notice/1798268245.pdf'\n    ];\n    if(u.protocol==='https:'&&!u.username&&!u.password&&(allowed.some(h=>u.hostname===h||u.hostname.endsWith('.'+h))||verifiedGuMirrors.includes(u.href)))return u.href;\n";
assert.equal(proofCore.split(noticeAfter).length,2);assert(!proofCore.includes(noticeBefore));
const baseline=proofCore.replace(n.coreReplacement.new,n.coreReplacement.old).replace(noticeAfter,noticeBefore);
assert.equal(sha(Buffer.from(baseline)),n.baseCore);
for(const [f,v] of Object.entries(n.files)){const bytes=f==='app-core-v65.js'?Buffer.from(proofCore.replace(noticeAfter,noticeBefore)):f==='data/notes/manifest.json'?restore('manifest'):read(f);assert.equal(sha(bytes),v.new,f);}
const extract=(s,k)=>{const prefix='const '+k+' = ',start=s.indexOf(prefix)+prefix.length,end=s.indexOf(';\n',start);assert(start>=prefix.length);return JSON.parse(s.slice(start,end))};
const docs=extract(core,'SEM7_P1_DOCS'),slice=(a,b)=>{const i=core.indexOf(a),j=core.indexOf(b,i);assert(i>=0&&j>i,a);return core.slice(i,j)};
const noteCtx={console,SEM7_P1_DOCS:docs,sem7DocCache:{},sem7DocPromises:{},URL,atob,Uint8Array,Blob,DecompressionStream,Response,fetch:async f=>({ok:true,json:async()=>parse(f)})};
vm.createContext(noteCtx);vm.runInContext(slice('function esc(s) {','function showToast(')+slice('async function decompressGzipJson(','function applyUserHighlightsToHtml(')+slice('function unitNoteBlocks(','// Kept inside each expanded note'),noteCtx);
let count=0,caveats=0;const readers=new Map();
const get=async key=>{if(!readers.has(key)){assert(docs.some(d=>d.id===key));readers.set(key,await noteCtx.loadSem7DocPages(key))}return readers.get(key)};
for(const e of n.pages){
 const pages=await get(e.key),body=pages[e.page];assert.equal(sha(body),e.new);
 if(e.GU7PrefixPreserved){const i=body.indexOf('\n\n**Dated constitutional update (12 December 2026):**');assert(i>=0);assert.equal(sha(body.slice(0,i)),e.old);caveats++}
 const rendered=noteCtx.unitNoteBlocks(body).map(b=>b.html).join('');
 assert(rendered.includes('Dated constitutional update (12 December 2026)')&&rendered.includes('278682.pdf')&&rendered.includes('278700.pdf'));count++;
}
assert.equal(count,17);assert.equal(caveats,2);assert.equal(readers.size,14);
for(const e of ledger.preservedPages)assert.equal(sha((await get(e.key))[e.page]),e.sha256);
assert.equal(ledger.preservedPages.length,249);
for(const [key,pages] of readers)assert.strictEqual(await noteCtx.loadSem7DocPages(key),pages);
const noteManifest=parse('data/notes/manifest.json');assert.equal(n.affectedManifest.length,5);
for(const name of n.affectedManifest){const row=noteManifest.chunks[name],merged=await noteCtx.pwLoadChunk('data/notes/'+name),bytes=pack(merged);assert.equal(sha(bytes),row.sha256);assert.equal(bytes.length,row.bytes);assert.equal(Object.keys(merged).length,row.docs)}
for(const f of p.files)assert.equal(sha(read(f.path)),f.sha256,f.path);
assert.equal(sha(pack(parse(p.pyq.path).uploaded[p.pyq.row])),p.pyq.sha256);
// Verify the whole current additive GU5 release before restoring the old exact constitutional proof in memory.
const {verifyGU5}=await import('../gu5-v163/native.mjs');
const manifest=await verifyGU5(root);assert.equal(sha(pack(manifest)),p.manifestAfter);
assert.equal(manifest.total,p.total);assert.equal(manifest.indexCount,p.total);
const all=new Map();for(let ci=0;ci<manifest.chunks.length;ci++){const c=manifest.chunks[ci],rows=c.files.flatMap(f=>parse('data/mcq/'+f));assert.equal(sha(pack(rows)).slice(0,16),c.sha256);assert.equal(rows.length,c.count);for(let i=0;i<c.files.length;i++)assert.equal(read('data/mcq/'+c.files[i]).length,c.partBytes[i]);for(const row of rows){assert(!all.has(row.id));all.set(row.id,ci)}}
const index=manifest.indexFiles.flatMap(f=>parse('data/mcq/'+f));assert.equal(index.length,p.total);assert.equal(all.size,p.total);assert.equal(new Set(index.map(r=>r.id)).size,p.total);assert(index.every(r=>all.get(r.id)===r.chunk));
const original=JSON.parse(JSON.stringify(manifest));for(const [i,r] of Object.entries(p.oldLogicalRows))original.chunks[Number(i)]=r;assert.equal(sha(pack(original)),p.manifestBefore);
assert.deepEqual(parse('data/mcq/chunk-0001.json'),manifest.chunks[1].files.flatMap(f=>parse('data/mcq/'+f)));
for(const row of p.physical)assert.deepEqual(parse(row.path)[row.row],p.questions[row.id]);assert.equal(p.physical.length,6);const ids=Object.keys(p.questions);assert.equal(ids.length,5);
const ctx={manifest:null,chunkCache:{},loadError:null,ui:{scope:'all',difficulty:'mixed'},fetch:null};let rejected=true,requests=[];
ctx.fetch=async f=>{requests.push(f);if(f==='data/mcq/chunk-0001.part2.json'&&rejected)return{ok:false,status:503};return{ok:true,json:async()=>f==='data/mcq/manifest.json'?JSON.parse(JSON.stringify(manifest)):parse(f)}};
vm.createContext(ctx);vm.runInContext(slice('function hashStr(s)','function todayIST(')+slice('function nextSlice(','// Latest completed answer')+slice('function sessionSummary(','function objectRecord('),ctx);
const m=await ctx.loadManifest();assert.equal(m.total,p.total);assert(!requests.some(f=>/chunk-/.test(f)));assert(ids.every(id=>Array.from(ctx.scopeIds()).includes(id)));
await assert.rejects(ctx.loadQuestions(ids),/503/);rejected=false;const loaded=await ctx.loadQuestions(ids);assert.equal(loaded.length,ids.length);
for(let i=0;i<ids.length;i++)assert.equal(JSON.stringify(loaded[i]),JSON.stringify(p.questions[ids[i]]));
const before=requests.length;await ctx.loadQuestions(ids);assert.equal(requests.length,before);
const shuffled=loaded.map(q=>({...q,...ctx.shuffledOpts(q,'107th-correction')}));for(let i=0;i<ids.length;i++)assert.equal(shuffled[i].opts[shuffled[i].ans],loaded[i].opts[loaded[i].ans]);
assert.equal(ctx.sessionSummary({items:shuffled,answers:Object.fromEntries(shuffled.map(q=>[q.id,q.ans])),done:true}).correct,5);
assert.equal(ctx.sessionSummary({items:shuffled,answers:Object.fromEntries(shuffled.map(q=>[q.id,(q.ans+1)%4])),done:true}).correct,0);
console.log('PASS 17 approved notes page corrections, 249 unchanged pages, 2 exact GU7 prefixes, 5 logical note rows, 5 unique/6 physical generated MCQs, 9235 total exact index, one generated PYQ model, native retry/cache/shuffle/score, no remote');
