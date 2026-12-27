"""Bounded, official notice headline extraction. No linked PDFs are downloaded."""
import argparse, concurrent.futures, datetime as dt, hashlib, json, re, os, time
from urllib.error import HTTPError, URLError
from http.client import HTTPException, IncompleteRead
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urljoin, urlsplit, urlunsplit
from urllib.request import build_opener, Request, HTTPRedirectHandler
from lxml import etree, html

# Each URL/host is independent, fixed, and domain-restricted. Probe-only sources do not publish.
GU_COLLEGE='https://sites.google.com/a/gauhati.ac.in/notifications/college/examination'
GU_RESULT_NOTICES='https://web.gauhati.ac.in/result-notifications'
GU_SOURCES={GU_COLLEGE,GU_RESULT_NOTICES}
SOURCES = [
 ('gu','gu-exams','https://gauhati.ac.in/examinations/notifications/', 'probe'),
 ('gu','gu-affiliated-exams',GU_COLLEGE,'gu-college'),
 ('gu','gu-results','https://gauhati.ac.in/results/', 'probe'),
 ('gu','gu-result-announcements',GU_RESULT_NOTICES,'gu-result-list'),
 ('gu','gu-academic','https://gauhati.ac.in/notices/academic/', 'gu-record'),
 ('gu','gu-admissions','https://admissions.gauhati.ac.in/notices/', 'gu-admissions'),
 ('rtu','rtu-notices','https://www.rtuassam.ac.in/notice.php','rtu'),
 ('rtu','rtu-results','https://www.rtuassam.ac.in/result_exam_notice.php','rtu'),
 ('dibrugarh','dib-notices','https://www.dibru.ac.in/categories/notifications','dib'),
 ('dibrugarh','dib-public-api','https://lionfish-app-3a378.ondigitalocean.app/api/website/public/posts?category_id=1&page=1&search=','dib-api'),
 ('du','du-notices','https://www.du.ac.in/index.php?page=notifications','du'),
 ('du','du-exams','https://www.exam.du.ac.in/','probe'),
 ('jnu','jnu-official','https://www.jnu.ac.in/notices','jnu'),
 ('bhu','bhu-notices','https://www.bhu.ac.in/notification/','probe'),
 ('bhu','bhu-admissions','https://admission.bhu.ac.in/en','bhu-adm'),
 ('uoh','uoh-academic','https://acad.uohyd.ac.in/','uoh'),
 ('jmi','jmi-exams','https://www.jmi.ac.in/ACADEMICS/Examinations/Notices','jmi'),
 ('amu','amu-exams','https://www.amucontrollerexams.com/','amu'),
]
HOSTS = {
 'gu': {'gauhati.ac.in','www.gauhati.ac.in','admissions.gauhati.ac.in'},
 'rtu': {'rtuassam.ac.in','www.rtuassam.ac.in'},
 'dibrugarh': {'dibru.ac.in','www.dibru.ac.in'},
 'du': {'du.ac.in','www.du.ac.in','exam.du.ac.in','www.exam.du.ac.in'},
 'jnu': {'jnu.ac.in','www.jnu.ac.in'},
 'bhu': {'bhu.ac.in','www.bhu.ac.in','admission.bhu.ac.in'},
 'uoh': {'acad.uohyd.ac.in'},
 'jmi': {'jmi.ac.in','www.jmi.ac.in'},
 'amu': {'amucontrollerexams.com','www.amucontrollerexams.com'},
}
MAX_BODY=1_500_000
GU_COLLEGE_MAX=4_000_000
def body_limit(u):return GU_COLLEGE_MAX if u==GU_COLLEGE else MAX_BODY
DIB_API=next(url for _,_,url,mode in SOURCES if mode=='dib-api')
SKIP=re.compile(r'(?i)\b(?:short[ -]?listed|selected candidates|selection list|merit list|admission list|hostel.{0,20}list|list of students|list of candidates|individual result|roll\s*(?:no|numbers?)|registration\s*(?:ids?|numbers?)|marksheet of|obituary|class [ivx]{1,4}\b)\b')
CATEGORIES={
 'procurement': r'\b(?:tenders?|e[ -]?bid|auction|notice inviting quotation|niq)\b',
 'recruitment': r'\b(?:recruitment|vacanc(?:y|ies)|job advertisement|non[ -]?teaching posts?|post of assistant professor)\b',
 'administrative': r'\b(?:administrative circular|office order|administrative notification)\b',
 'holiday':r'\b(?:vacation|holiday list|holiday notice)\b',
 'event':r'\b(?:conference|workshop|symposium|seminar|public lecture|orientation|celebration|hackathon)\b',
 'result': r'\b(?:result|results|re[ -]?evaluation|re[ -]?checking|scrutiny)\b',
 'scholarship':r'\b(?:scholarship|financial support scheme|studentship|fellowship)\b',
 'registration':r'\b(?:registration|enrol(?:l)?ment|continuation|add/drop|form fill[ -]?up)\b',
 'admission':r'\b(?:admission|admissions|counselling|prospectus)\b',
 'exam':r'\b(?:exam(?:ination)?s?|admit cards?|date[ -]?sheet|time[ -]?table|hall tickets?)\b',
 'academic':r'\b(?:academic calendar|resumption of classes|classes are cancelled|dissertation guide|guidelines for.{0,24}(?:semester|fyugp))\b',
 'other':r'\b(?:notice|notification|circular|announcement|corrigendum|memorandum)\b',
}

def norm(s): return ' '.join(s.split())
def value(el): return norm(el.text_content())
def key(s): return norm(re.sub(r'[^\w]+',' ',s.casefold()))
def date(s):
 s=norm(s)
 s=re.sub(r'^(?:posted on |published on: |[A-Za-z]{3}, )','',s,flags=re.I)
 s=re.sub(r'(?<=\d)(?:st|nd|rd|th)\b','',s)
 for form in ('%d-%b-%Y','%d-%m-%Y','%d/%m/%Y','%Y-%m-%d','%b %d, %Y','%d %b %Y','%d %B %Y'):
  try: return dt.datetime.strptime(s,form).date()
  except ValueError: pass
 return None
def gu_drive_link(u):
 try:
  p=urlsplit(u); q=parse_qs(p.query,keep_blank_values=True)
  return p.scheme=='https' and p.netloc=='drive.google.com' and not p.fragment and bool(re.fullmatch(r'/file/d/[A-Za-z0-9_-]{20,100}/view',p.path)) and (not q or (set(q)=={'usp'} and q['usp'] in [['drive_link'],['sharing']]))
 except ValueError:return False

def allowed(k,u):
 if k=='gu' and (u in GU_SOURCES or gu_drive_link(u)):return True
 try:
  p=urlsplit(u)
  return p.scheme=='https' and p.hostname in HOSTS[k] and p.port in (None,443) and not p.username and not p.password and not re.search(r'[\s\\\x00-\x1f]',u)
 except ValueError: return False
def canonical(u):
 if gu_drive_link(u):return 'https://drive.google.com'+urlsplit(u).path
 p=urlsplit(u); h=p.hostname.removeprefix('www.')
 q=parse_qs(p.query)
 if h=='du.ac.in' and q.get('cntnt01articleid'): return 'https://du.ac.in/article/'+q['cntnt01articleid'][0]
 return urlunsplit(('https',h,p.path.rstrip('/'),p.query,''))
class Redirect(HTTPRedirectHandler):
 max_redirections=3
 def __init__(self,k): self.k=k
 def redirect_request(self,req,fp,code,msg,headers,newurl):
  if not allowed(self.k,newurl) or (self.k=='gu' and gu_drive_link(newurl)): raise ValueError('off-domain or non-index redirect rejected')
  return super().redirect_request(req,fp,code,msg,headers,newurl)
class NoRedirect(HTTPRedirectHandler):
 def redirect_request(self,*args,**kwargs): raise ValueError('API redirect rejected')
def fetch_once(k,u):
 if k=='dibrugarh' and u==DIB_API:
  req=Request(u,headers={'User-Agent':'PoliticalWorldNotices/1.0','Accept':'application/json'})
  with build_opener(NoRedirect()).open(req,timeout=12) as r:
   if r.url!=DIB_API or r.headers.get_content_type()!='application/json':raise ValueError('unexpected public API response')
   b=r.read(MAX_BODY+1)
   if len(b)>MAX_BODY:raise ValueError('body limit exceeded')
   return b
 if not allowed(k,u) or (k=='gu' and gu_drive_link(u)): raise ValueError('nonallowlisted source')
 o=build_opener(Redirect(k))
 req=Request(u,headers={'User-Agent':'PoliticalWorldNotices/1.0 (+https://hoqueparvizul-commits.github.io/political-world/)','Accept':'text/html'})
 with o.open(req,timeout=12) as r:
  if not allowed(k,r.url) or r.headers.get_content_type() not in ('text/html','application/xhtml+xml'):
   raise ValueError('unexpected endpoint or content')
  b=r.read(body_limit(u)+1)
  if len(b)>body_limit(u): raise ValueError('body limit exceeded')
  return b

def fetch(k,u):
 # Once only for a transient connection/read timeout or incomplete response. Do not retry denials,
 # rate limits, other errors, changed layouts, or invalid content.
 # Preserve the 12s request timeout and 8min workflow execution cap; if the
 # first operation spent over 13s, do not extend it with another attempt.
 started=time.monotonic()
 try:
  return fetch_once(k,u)
 except (TimeoutError,URLError,IncompleteRead) as e:
  if isinstance(e,HTTPError) or not (isinstance(e,(TimeoutError,IncompleteRead)) or isinstance(getattr(e,'reason',None),(TimeoutError,IncompleteRead))) or time.monotonic()-started>13:
   raise
  time.sleep(1)
  return fetch_once(k,u)

def candidate_rows(mode,doc):
 if mode=='gu-college':
  # Official linked Google Sites page: separate date, heading and single notice document in each section.
  for row in doc.xpath('//section[starts-with(@id,"h.")][.//h3]'):
   dates=row.xpath('.//h3'); texts=row.xpath('.//p[contains(concat(" ",normalize-space(@class)," ")," zfr3Q ")]'); links=[a.get('href') for a in row.xpath('.//a[@href]') if gu_drive_link(a.get('href'))]
   if len(dates)==len(texts)==len(links)==1:
    stamp=re.sub(r'\s+','',value(dates[0]))
    if re.fullmatch(r'\d{2}-\d{2}-\d{4}',stamp):yield value(texts[0]),links[0],stamp,False
 elif mode=='gu-result-list':
  # Only public examination-level result headlines. Do not download result PDFs or individual records.
  for a in doc.xpath('//p[contains(concat(" ",normalize-space(@class)," ")," zfr3Q ")]/a[@href]'):
   title=value(a)
   if gu_drive_link(a.get('href')) and re.match(r'(?i)^(?:Revised |Re-evaluation )?Result\s*:\s*Examination\s+',title):
    yield title,a.get('href'),'',True
 elif mode=='gu-record':
  for item in doc.xpath('//main//div[@class="gu-record-item"][p[@class="gu-record-item__title"]/a[@href]][div[@class="gu-record-item__meta"]/span]'):
   a=item.xpath('./p[@class="gu-record-item__title"]/a')[0]
   yield value(a).removesuffix('↗').strip(),a.get('href'),value(item.xpath('./div[@class="gu-record-item__meta"]/span')[0]),False
 elif mode=='gu-admissions':
  for item in doc.xpath('//div[@class="gu-notice-item"][.//a[@class="gu-notice-view-link"]][.//div[@class="gu-notice-meta"]/span]'):
   title=item.xpath('.//div[@class="gu-notice-title"]')
   links=item.xpath('.//a[@class="gu-notice-view-link"]/@href')
   if len(title)==len(links)==1:yield value(title[0]),links[0],value(item.xpath('.//div[@class="gu-notice-meta"]/span')[0]),False
 elif mode=='bhu-adm':
  for row in doc.xpath('//table/tbody/tr[td[2]//a[starts-with(@href,"/en/notice/")]][td[3]]'):
   a=row.xpath('./td[2]//a[starts-with(@href,"/en/notice/")]')
   if len(a)==1:yield value(a[0]),a[0].get('href'),value(row.xpath('./td[3]')[0]),False
 elif mode=='rtu':
  for td in doc.xpath('//tr/td[contains(concat(" ",normalize-space(@class)," ")," text-danger ")][span[@class="text-primary"]]'):
   links=td.xpath('./a[normalize-space()="View"]/@href')
   dates=td.xpath('./span[@class="text-primary"]')
   if len(links)==len(dates)==1: yield norm(' '.join(td.xpath('./text()[normalize-space()]'))),links[0],value(dates[0]),False
 elif mode=='du':
  for row in doc.xpath('//li[@class="ma_news"][div[@class="news-date"]][a[@href]]'):
   a=row.xpath('./a')[0];yield value(a),a.get('href'),value(row.xpath('./div[@class="news-date"]')[0]),False
 elif mode=='jnu':
  for row in doc.xpath('//tr[td[@headers="view-field-notice-date-table-column"]][td[@headers="view-title-table-column"]//a[@href]]'):
   a=row.xpath('./td[@headers="view-title-table-column"]//a')[0]
   yield value(a),a.get('href'),value(row.xpath('./td[@headers="view-field-notice-date-table-column"]')[0]),False
 elif mode=='jmi':
  for row in doc.xpath('//*[@id="MainContent"]//div[contains(concat(" ",normalize-space(@class)," ")," post-desc ")][a[@href]][.//span[@class="date-post"]]'):
   a=row.xpath('./a')[0];yield value(a),a.get('href'),value(row.xpath('.//span[@class="date-post"]')[0]),False
 elif mode=='amu':
  for a in doc.xpath('//div[@class="card-header text-white bg-amu-green"][normalize-space()="Notices & Updates"]/following-sibling::div[1]//div[@class="pb-3"]/a[@href]'):
   yield value(a),a.get('href'),'',True
 elif mode=='uoh':
  for a in doc.xpath('//a[@class="auto-style140"][@href][.//span[@class="auto-style252"]]'):
   yield value(a),a.get('href'),'',True
 elif mode=='dib':
  for a in doc.xpath('//main//a[starts-with(@href,"/posts/")][ancestor::article[.//time[@datetime]]]'):
   dates=a.xpath('ancestor::article[1]//time/@datetime')
   if len(dates)==1: yield value(a),a.get('href'),dates[0].split('T',1)[0],False

def link_ok(mode,u):
 p=urlsplit(u); q=parse_qs(p.query)
 if mode in ('gu-college','gu-result-list'):return gu_drive_link(u)
 if mode=='gu-record': return p.hostname in {'gauhati.ac.in','www.gauhati.ac.in'} and bool(re.fullmatch(r'/wp-content/uploads/20\d{2}/\d{2}/[^/]+\.pdf',p.path,re.I)) and not q
 if mode=='gu-admissions': return p.hostname=='admissions.gauhati.ac.in' and bool(re.fullmatch(r'/media/notices/20\d{2}/\d{2}/[^/]+\.pdf',p.path,re.I)) and not q
 if mode=='bhu-adm': return p.hostname=='admission.bhu.ac.in' and bool(re.fullmatch(r'/en/notice/[a-z0-9-]+/[a-z0-9]{15,50}',p.path)) and not q
 if mode=='rtu': return bool(re.fullmatch(r'/upload/(?:notice|result_exam_notice)/[^/]+\.pdf',p.path,re.I)) and not q
 if mode=='du': return p.path=='/index.php' and q.get('mact')==['News,cntnt01,detail,0'] and bool(re.fullmatch(r'\d+',q.get('cntnt01articleid',[''])[0]))
 if mode=='jnu': return bool(re.fullmatch(r'/sites/default/files/(?:notices|inline-files)/[^/]+\.pdf',p.path,re.I)) and not q
 if mode=='jmi': return p.path=='/ACADEMICS/Examinations/Notices' and len(q)==1 and bool(re.fullmatch(r'[\w$^=+/\-]{10,100}',q.get('Notices',[''])[0]))
 if mode=='amu': return bool(re.fullmatch(r'/page/view/[a-z0-9-]+-\d+',p.path)) and not q
 if mode=='uoh': return bool(re.fullmatch(r'/[A-Za-z0-9_-]+\.html',p.path)) and not q
 if mode in ('dib','dib-api'): return bool(re.fullmatch(r'/posts/[a-z0-9-]+',p.path)) and not q
 return False

def extract(k,base,mode,body,today):
 if mode=='probe': return [],'probe-only'
 if mode=='gu-college' and (k!='gu' or base!=GU_COLLEGE):raise ValueError('unexpected GU college source')
 if mode=='gu-result-list' and (k!='gu' or base!=GU_RESULT_NOTICES):raise ValueError('unexpected GU result source')
 if mode=='dib-api':
  payload=json.loads(body)
  if not isinstance(payload,dict) or payload.get('current_page')!=1 or not isinstance(payload.get('data'),list):raise ValueError('unexpected public post schema')
  rows=[]
  for record in payload['data'][:80]:
   if not isinstance(record,dict) or record.get('status')!='published' or record.get('visibility')!='Public' or record.get('deleted_at') is not None:continue
   categories=record.get('categories')
   if not isinstance(categories,list) or not any(isinstance(c,dict) and c.get('id')==1 and c.get('slug')=='notifications' for c in categories):continue
   slug=record.get('slug'); title=record.get('title'); d=record.get('published_date')
   if not all(isinstance(x,str) for x in (slug,title,d)) or not re.fullmatch(r'[a-z0-9-]{5,240}',slug):continue
   try:
    stamp=dt.datetime.fromisoformat(d)
    if stamp.tzinfo is None:continue
    d=stamp.astimezone(dt.timezone(dt.timedelta(hours=5,minutes=30))).date().isoformat()
   except ValueError:continue
   rows.append((title,'https://www.dibru.ac.in/posts/'+slug,d,False))
 else:
  doc=html.fromstring(body,parser=html.HTMLParser(encoding='utf-8',no_network=True))
  rows=list(candidate_rows(mode,doc))
 if not rows: return [],'no recognised notice markup'
 accepted=[]
 for title,href,raw_date,undated in rows[:80]:
  title=norm(title); u=urljoin(base,href.strip()); p=urlsplit(u)
  u=urlunsplit((p.scheme,p.netloc,p.path,p.query,''))
  if not (16<=len(title)<=240) or '\ufffd' in title or SKIP.search(title) or re.search(r'(?i)\S+@\S+|\b\d{10,}\b|<[^>]+>',title):continue
  if not allowed(k,u) or not link_ok(mode,u):continue
  if mode in ('gu-college','gu-result-list'):
   u=canonical(u)
  if mode=='jmi':
   raw=parse_qs(urlsplit(u).query)['Notices'][0]
   u=urlunsplit(('https',urlsplit(u).netloc,urlsplit(u).path,urlencode({'Notices':raw}),''))
  category=next((c for c,p in CATEGORIES.items() if re.search(p,title,re.I)),None)
  if category=='other' and (len(title.split())<4 or key(title) in {'view all university notices','all university notices','view all notices here','click here to view notice'}):continue
  if not category or re.search(r'(?i)\b(?:Dr|Prof|Mr|Ms|Mrs)\.\s+[A-Z]',title):continue
  d=date(raw_date)
  if raw_date and not d:continue
  if d and not today-dt.timedelta(days=45)<=d<=today:continue
  if not d:
   current=re.compile(r'(?<!\d)(?:'+str(today.year)+r'|'+str(today.year+1)+r')(?!\d)')
   if not undated or not current.search(title) or category not in {'admission','registration','exam','result','academic'}:continue
   if mode=='uoh' and (category!='admission' or not title.casefold().startswith('admission notification')):continue
  published=d.isoformat() if d else None
  accepted.append({
    'id':k+'-auto-'+hashlib.sha256(canonical(u).encode()).hexdigest()[:20],
    'kind':'notice','category':category,'title':title,'published':published,'observedOn':today.isoformat(),
    'audience':{'recruitment':'Eligible job applicants; see the official notice.', 'procurement':'Eligible vendors or bidders; see the official notice.', 'administrative':'Affected staff or campus members; check the official notice.', 'event':'People eligible to attend; check the official notice.'}.get(category,'Check the programme and cohort specified in the official notice.'),
    'description':'Title listed by the university. Open the original for dates, eligibility and any later changes.' + ('' if d else ' Publication date was not listed.'),
    'url':u,**({'sourceUrl':base} if mode in ('gu-college','gu-result-list') else {}),'baRelevance':{'level':'Check applicability','why':{'recruitment':'Not a BA course notice; check the role and eligibility.', 'procurement':'Not a BA course notice; check the tender scope and eligibility.', 'administrative':'Campus administration; confirm whether the notice affects you.', 'event':'Check whether the event is open to you.'}.get(category,'Confirm whether the official notice applies to your course, campus and cohort.')},
  })
 return accepted[:30 if mode=='gu-college' else 12],'recognised'

def validate(feed):
 if not isinstance(feed,dict) or feed.get('schema')!=1 or set(feed.get('universities',{}))!=set(HOSTS):raise ValueError('unexpected feed structure')
 for k,v in feed['universities'].items():
  if not isinstance(v.get('sources'),list) or not isinstance(v.get('notices'),list):raise ValueError('bad campus structure')
  ids=set()
  for n in v['notices']:
   for field in ('id','title','kind','category','url'):
    if not isinstance(n.get(field),str) or not n[field]:raise ValueError('bad notice field')
   if n['id'] in ids:raise ValueError('duplicate notice ID')
   ids.add(n['id'])
   if n['id'].startswith(k+'-auto-'):
    if not allowed(k,n['url']) or (gu_drive_link(n['url']) and (k!='gu' or n.get('sourceUrl') not in GU_SOURCES)) or n['kind']!='notice' or n['category'] not in CATEGORIES or n.get('baRelevance',{}).get('level')!='Check applicability':raise ValueError('invalid generated notice')
    if n.get('published') is not None and not date(n['published']):raise ValueError('invalid publication date')
    seen=n.get('observedOn')
    if not isinstance(seen,str) or dt.date.fromisoformat(seen).isoformat()!=seen:raise ValueError('invalid observation date')
 return feed

def merge(feed,batches,today):
 n=0
 for k,new in batches:
  items=feed['universities'][k]['notices']
  urls={canonical(x['url']) for x in items}
  identities={x['id'] for x in items}
  titles={(key(x['title']),x.get('published')) for x in items}
  autos=sum(x['id'].startswith(k+'-auto-') for x in items)
  for x in new:
   ident=(key(x['title']),x.get('published'))
   if canonical(x['url']) in urls or x['id'] in identities or ident in titles:continue
   if k=='gu' and x.get('sourceUrl')==GU_COLLEGE and x.get('published')=='2026-12-24' and key(x['title'])==key('Tentative Programme of FYUGP 7th Semester B.A./B.Sc/B.Com (Regular) Examination, 2026 (For Batch - 2023)') and (key('Tentative Programme of FYUGP 7th Semester B.A./B.Sc (Regular) Examination, 2026 (For Batch - 2023)'),x['published']) in titles:continue
   # Keep all hand-verified rows. Rotate only older machine-generated records.
   if autos>=250:
    old=next((i for i in range(len(items)-1,-1,-1) if items[i]['id'].startswith(k+'-auto-')),None)
    if old is None:break
    items.pop(old);autos-=1
   items.insert(0,x); n+=1;autos+=1
   urls.add(canonical(x['url']));identities.add(x['id']);titles.add(ident)
 if n:feed['checkedOn']=today.isoformat()
 return n

def record_check(feed,found,now,min_minutes=60):
 # Store explicitly partial coverage and last checked UTC time. Never imply a failed/probe-only source was read.
 previous=feed.get('sourceCheck')
 if previous:
  try:
   if now-dt.datetime.fromisoformat(previous['checkedAt'])<dt.timedelta(minutes=min_minutes):return False
  except (ValueError,TypeError,KeyError):pass
 feed['sourceCheck']={'checkedAt':now.isoformat(timespec='seconds'),'campuses':{
  campus:[{'source':label,'status':state,'eligible':len(out)} for k,label,out,state in found if k==campus] for campus in HOSTS}}
 return True

def main():
 ap=argparse.ArgumentParser()
 ap.add_argument('--feed',default='data/university-notices.json')
 ap.add_argument('--fixtures',type=Path)
 ap.add_argument('--as-of',type=dt.date.fromisoformat)
 ap.add_argument('--write',action='store_true')
 args=ap.parse_args()
 if args.write and (args.fixtures or args.as_of):ap.error('fixture runs cannot write production data')
 today=args.as_of or dt.datetime.now(dt.timezone(dt.timedelta(hours=5,minutes=30))).date()
 p=Path(args.feed);feed=validate(json.loads(p.read_text(encoding='utf-8')))
 def one(entry):
  k,label,url,mode=entry
  try:
   raw=(args.fixtures/(label+('.json' if mode=='dib-api' else '.html'))).read_bytes() if args.fixtures else fetch(k,url)
   if len(raw)>body_limit(url):raise ValueError('fixture body limit')
   out,state=extract(k,url,mode,raw,today)
   return k,label,out,state
  except (OSError,HTTPException,ValueError,etree.LxmlError) as e:return k,label,[],type(e).__name__
 with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool: found=list(pool.map(one,SOURCES))
 for k,label,out,state in found:print(f'{k} / {label}: {state}; {len(out)} eligible')
 n=merge(feed,[(k,out) for k,_,out,_ in found],today);status_changed=record_check(feed,found,dt.datetime.now(dt.timezone.utc),0 if n else 60);validate(feed);print(f'{n} novel records; existing verified records retained; status changed: {status_changed}')
 summary=os.environ.get('GITHUB_STEP_SUMMARY')
 if summary:
  with open(summary,'a',encoding='utf-8') as f:
   f.write(f'### Notice index check ({dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")})\n\n')
   f.write('| Campus | Source | Extraction | Eligible |\n|---|---|---|---:|\n')
   for k,label,out,state in found:f.write(f'| {k} | {label} | {state} | {len(out)} |\n')
   f.write(f'\nNovel records: {n}. A successful fetch does not imply complete source coverage.\n')
 if (n or status_changed) and args.write:
  tmp=p.with_suffix('.tmp')
  tmp.write_text(json.dumps(feed,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
  os.replace(tmp,p)
if __name__=='__main__':main()
