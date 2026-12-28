"""Verify exact reversible campus split and all 28 DU additions. Test-only; never edits production files."""
import pathlib,json,hashlib,tempfile,shutil,subprocess,sys,argparse
p=argparse.ArgumentParser();p.add_argument('root',type=pathlib.Path);p.add_argument('--output',choices=['core','manifest','index','sw','check'],default='check');a=p.parse_args()
root=a.root;here=pathlib.Path(__file__).parent;meta=json.loads((here/'transform-ledger.json').read_text());du=json.loads((here/'../du-v162/integrity-ledger.json').read_text());gu=json.loads((here/'../gu5-v163/ledger.json').read_text())
sha=lambda b:hashlib.sha256(b).hexdigest();pack=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).encode()
def reverse(s,ops):
 for e in reversed(ops):
  raw=s.encode();assert sha(raw)==e['afterSHA'];assert s.count(e['new'])==1;s=s.replace(e['new'],e['old'],1);assert sha(s.encode())==e['beforeSHA']
 return s
def get(s,k):
 marker='const '+k+' = ';i=s.index(marker)+len(marker);v,n=json.JSONDecoder().raw_decode(s[i:]);assert s[i:i+n].encode()==pack(v);return v,i,i+n
def one(s,a,b):
 assert s.count(a)==1;return s.replace(a,b,1)
# Reverse the exact v165 notice-only runtime patch before historical v164 proof.
notice_meta=json.loads((here/'../notice-v165/reversal.json').read_text())
def historical(f):
 raw=(root/f).read_bytes(); e=notice_meta[f]
 if f in ('index.html','sw.js'):
  v166=json.loads((here/'../du-practice-v166/ledger.json').read_text())['versions'][f]
  assert sha(raw)==v166['after']
  text=raw.decode();text=one(text,'./app-core-v65.js?v=166','./app-core-v65.js?v=165')
  text=one(text,'name="pw-release" content="166"','name="pw-release" content="165"') if f=='index.html' else one(text,'political-world-shell-v166','political-world-shell-v165')
  raw=text.encode();assert sha(raw)==v166['before']
 assert sha(raw)==e['after']
 old=reverse(raw.decode(),e['replacements'])
 assert sha(old.encode())==e['before']
 return old
# Reverse only approved version tokens and exact migration function, preserving old version assertion.
index=historical('index.html');assert sha(index.encode())=='c58a48bb0ce33bcb4adb9109d5793896d7a8c0a1698d21eceb5cc8a2320ec9f6'
index=one(one(index,'name="pw-release" content="164"','name="pw-release" content="163"'),'./app-core-v65.js?v=164','./app-core-v65.js?v=163');assert sha(index.encode())==gu['versionFiles']['index.html']['after']
sw=historical('sw.js');assert sha(sw.encode())=='9fb18cce69f1e67a4bfa6f60dacd31da61077c8c10bdd4bee2f1f1218b0faf12'
sw=one(one(sw,'political-world-shell-v164','political-world-shell-v163'),'./app-core-v65.js?v=164','./app-core-v65.js?v=163')
sw=one(sw,(here/'migrate-campus.js').read_text()+"self.addEventListener('activate', event => {","self.addEventListener('activate', event => {")
sw=one(sw,'const blueprintSafe=await migrateEmbeddedBlueprints(keys);const campusSafe=await migrateEmbeddedCampusContent(keys);\n    if(blueprintSafe&&campusSafe)','const blueprintSafe=await migrateEmbeddedBlueprints(keys);\n    if(blueprintSafe)');assert sha(sw.encode())==gu['versionFiles']['sw.js']['after']
if a.output=='index':sys.stdout.buffer.write(index.encode());exit()
if a.output=='sw':sys.stdout.buffer.write(sw.encode());exit()
s=historical('app-core-v65.js');assert sha(s.encode())==meta['guardSHA']
s=reverse(s,meta['guardLog']);assert sha(s.encode())==meta['intermediateSHA']
idx,_,_=get(s,'PW_CAMPUS_CONTENT_INDEX');assert idx==meta['index']
s=reverse(s,meta['loaderLog']);assert sha(s.encode())==meta['skeletonSHA']
v,i,j=get(s,'OTHER_UNIV_PAPERS');assert sha(pack(v))==meta['skeletonCampusSHA'];found=set();keys={'title','topics','officialCore','studyExtension'}
for group,e in idx.items():
 raw=(root/'data/notes/campus'/(e['sha']+'.json')).read_bytes();assert sha(raw)==e['sha'];d=json.loads(raw);assert raw==pack(d) and d['schema']==1 and d['campus']==e['campus'];assert [r[0] for r in d['papers']]==e['codes']
 for code,units in d['papers']:
  assert code not in found;found.add(code);paper=next(p for p in v[e['campus']] if p['code']==code);assert [{k:val for k,val in u.items() if k in keys} for u in units]==paper['units'];paper['units']=units
assert found=={p['code'] for papers in v.values() for p in papers};assert sha(pack(v))==meta['fullCampusSHA'];s=s[:i]+pack(v).decode()+s[j:];assert sha(s.encode())==meta['combinedSHA']
s=reverse(s,meta['readerLog']);assert sha(s.encode())==du['candidateCoreSHA']
# Reconstruct only the original v162 practice manifest for old DU proof; actual native v163 loader independently checks full bank.
mraw=(root/'data/mcq/manifest.json').read_bytes()
duq=json.loads((here/'../du-practice-v166/ledger.json').read_text());assert sha(mraw)==duq['globalAfter'];q=json.loads(mraw)
assert len(q['chunks'])==duq['oldChunks']+8 and len(q['indexFiles'])==duq['oldIndexFiles']+8
for f,digest in duq['addedFiles'].items():assert sha((root/f).read_bytes())==digest
q['chunks']=q['chunks'][:duq['oldChunks']];q['indexFiles']=q['indexFiles'][:duq['oldIndexFiles']]
for k in ('total','indexCount','newQuestions'):q[k]-=duq['addedCount']
q['version']-=2
for k in duq['phaseKeys']:assert q.pop(k)==100
mraw=pack(q);assert sha(mraw)==duq['globalBefore']==gu['globalAfter'];m=json.loads(mraw)
assert len(m['chunks'])==gu['oldChunks']+20 and len(m['indexFiles'])==gu['oldIndexFiles']+20
for f,digest in gu['addedFiles'].items():assert sha((root/f).read_bytes())==digest
m['chunks']=m['chunks'][:gu['oldChunks']];m['indexFiles']=m['indexFiles'][:gu['oldIndexFiles']];m['total']-=500;m['indexCount']-=500;m['newQuestions']-=500;m['version']-=1;del m[gu['phaseKey']]
prior=pack(m);assert sha(prior)==gu['globalBefore']==du['practiceSHA']
with tempfile.TemporaryDirectory() as td:
 t=pathlib.Path(td);(t/'data/notes').mkdir(parents=True);(t/'data/mcq').mkdir();(t/'app-core-v65.js').write_text(s);(t/'data/mcq/manifest.json').write_bytes(prior)
 for f in ['data/notes/manifest.json']+['data/notes/'+x for x in du['manifestEntries']]:shutil.copy2(root/f,t/f)
 frozen=here/'../notice-v165/base-notices.json';assert sha(frozen.read_bytes())==du['noticeSHA'];shutil.copy2(frozen,t/'data/university-notices.json')
 script=here/'../du-v162/restore-prior.py'
 c=subprocess.check_output(['python3',str(script),str(t),'--output','core']);n=subprocess.check_output(['python3',str(script),str(t),'--output','manifest'])
priorCore=c.decode();reader=json.loads((here/'../v162-reader-route/reversal.json').read_text());assert sha(c)==reader['baseSHA']
for e in reader['replacements']:priorCore=one(priorCore,e['old'],e['new'])
assert sha(priorCore.encode())==reader['candidateSHA']=='11a9644cde770d8dbdf5ef1862b1190b0f3fd8bd0a866df28f85ed9db5df540b'
assert sha(n)==du['baseManifestSHA']
if a.output=='core':sys.stdout.buffer.write(priorCore.encode())
elif a.output=='manifest':sys.stdout.buffer.write(n)
else:print('PASS exact all-campus hydration reversal, original reader/DU checksums, 28 native chunks/338 pages, original v163 version and practice proof, no app writes')
