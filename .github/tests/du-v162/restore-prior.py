"""Test-only proof: remove exact v162 DU additions and restore immutable v161 bytes.
Does not write any app file. Rejects every conflicting or changed row, chunk, or helper.
"""
import argparse,pathlib,json,hashlib,sys,gzip,base64
p=argparse.ArgumentParser();p.add_argument('root',type=pathlib.Path);p.add_argument('--output',choices=['core','manifest','check'],default='check');a=p.parse_args()
root=a.root;ledger=json.loads((pathlib.Path(__file__).parent/'integrity-ledger.json').read_text());sha=lambda b:hashlib.sha256(b).hexdigest();enc=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).encode()
candidate=(root/'app-core-v65.js').read_bytes();assert sha(candidate)==ledger['candidateCoreSHA']
mbytes=(root/'data/notes/manifest.json').read_bytes();assert sha(mbytes)==ledger['candidateManifestSHA']
assert sha((root/'data/mcq/manifest.json').read_bytes())==ledger['practiceSHA']
assert sha((root/'data/university-notices.json').read_bytes())==ledger['noticeSHA']
s=candidate.decode();new=ledger['courses'];papers=[v['paper'] for v in new];docs=[d for v in new for d in v['docs']];rows=[v['registryRow'] for v in new];entries=ledger['manifestEntries']
assert len(papers)==len(rows)==len(entries)==28 and len(docs)==ledger['docsDelta']==135
ids={p['code'] for p in papers};upcs={p['upc'] for p in papers};dids={d['id'] for d in docs};assert len(ids)==len(upcs)==28 and len(dids)==135
def get(text,k):
 m='const '+k+' = ';i=text.index(m)+len(m);v,n=json.JSONDecoder().raw_decode(text[i:]);assert text[i:i+n].encode()==enc(v);return v,i,i+n
for k in ['OTHER_UNIV_PAPERS','SEM7_P1_DOCS','UNIVERSITY_SYLLABI']:
 v,i,j=get(s,k)
 if k=='OTHER_UNIV_PAPERS':
  assert [p for p in v['du'] if p['code'] in ids or p.get('upc') in upcs]==papers
  v['du']=[p for p in v['du'] if p['code'] not in ids]
 elif k=='SEM7_P1_DOCS':
  assert [d for d in v if d['id'] in dids or d['paperCode'] in ids]==docs
  v=[d for d in v if d['id'] not in dids]
 else:
  du=next(x for x in v if x['id']=='du');assert [r for r in du['rows'] if r[1] in upcs]==rows
  du['rows']=[r for r in du['rows'] if r[1] not in upcs]
 s=s[:i]+enc(v).decode()+s[j:]
raw=s.encode();assert sha(raw)==ledger['helperOnlySHA']
for op in reversed(ledger['reverse']):
 assert sha(raw)==op['afterSHA'];before,after=op['old'].encode(),op['new'].encode()
 for offset in reversed(op['offsets']):
  assert raw[offset:offset+len(after)]==after
  raw=raw[:offset]+before+raw[offset+len(after):]
 assert sha(raw)==op['beforeSHA']
assert sha(raw)==ledger['baseCoreSHA']=='f4fe46cf7514ff74040e3b13ec02d22afa27614f318ca18bbf030305d1cb3eb0'
manifest=json.loads(mbytes);owners={x['id']:x for x in docs};page_count=0
for k,e in entries.items():
 assert manifest['chunks'][k]==e and e['files']==[k] and e['parts']==1
 payload=(root/'data/notes'/k).read_bytes();packed=json.loads(payload);logical=enc(packed)
 assert len(payload)==e['partBytes'][0] and len(logical)==e['bytes'] and sha(logical)==e['sha256'] and len(packed)==e['docs']
 assert set(packed)=={d['id'] for d in docs if d['chunk']==k}
 for did,v in packed.items():
  pages=json.loads(gzip.decompress(base64.b64decode(v)));assert len(pages)==owners[did]['pageCount'];page_count+=len(pages)
 del manifest['chunks'][k]
assert page_count==338;manifest['totalDocs']-=135;mprior=enc(manifest)
assert sha(mprior)==ledger['baseManifestSHA']=='40104c21cc16c88d548cbece50df178903d3ccca66a2f673ea12f67294cadad9'
if a.output=='core':sys.stdout.buffer.write(raw)
elif a.output=='manifest':sys.stdout.buffer.write(mprior)
else:print('PASS exact reversible v162 DU core/manifest; 28 courses,135 native readers,338 pages, prior practice and notices exact')
