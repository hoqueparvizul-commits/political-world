import copy, datetime as dt, json, unittest, io
from contextlib import redirect_stdout
from http.client import IncompleteRead, HTTPException
from pathlib import Path
from refresh_notices import HOSTS, GU_COLLEGE, GU_RESULT_NOTICES, extract, fetch, merge, validate, record_check, allowed, canonical, body_limit, main, SOURCES
from urllib.error import HTTPError, URLError
from unittest.mock import patch

TODAY=dt.date(2026,12,24)
EXAMPLES=[
 ('gu','https://gauhati.ac.in/notices/academic/','gu-record','<main><div class="gu-record-item"><p class="gu-record-item__title"><a href="/wp-content/uploads/2026/12/a.pdf">Academic Calendar for January 2027 ↗</a></p><div class="gu-record-item__meta"><span>23 Dec 2026</span><span>Academic</span></div></div></main>'),
 ('gu','https://admissions.gauhati.ac.in/notices/','gu-admissions','<div class="gu-notice-item"><div class="gu-notice-title">Admission Notification for January 2027</div><div class="gu-notice-meta"><span>23 Dec 2026</span></div><a class="gu-notice-view-link" href="/media/notices/2026/12/notice.pdf">View</a></div>'),
 ('bhu','https://admission.bhu.ac.in/en','bhu-adm','<table><tbody><tr><td>1</td><td><a href="/en/notice/ug-admission/a4oqvdz6y4g99eisy5s33nna">Undergraduate Admission Information 2027</a></td><td>23/12/2026</td><td>View</td></tr></tbody></table>'),
 ('rtu','https://www.rtuassam.ac.in/notice.php','rtu','<table><tr><td class="text-danger">UG Semester Examination Schedule 2026<a href="/upload/notice/123.pdf">View</a><span class="text-primary">23-Dec-2026</span></td></tr></table>'),
 ('du','https://www.du.ac.in/index.php?page=notifications','du','<li class="ma_news"><a href="/index.php?mact=News,cntnt01,detail,0&amp;cntnt01articleid=23">Last date of undergraduate admissions</a><div class="news-date">posted on Dec 23, 2026</div></li>'),
 ('jnu','https://www.jnu.ac.in/notices','jnu','<table><tr><td headers="view-title-table-column"><a href="/sites/default/files/notices/a.pdf">Registration for the Winter Semester 2027</a></td><td headers="view-field-notice-date-table-column">Wed, 23-12-2026</td></tr></table>'),
 ('jmi','https://www.jmi.ac.in/ACADEMICS/Examinations/Notices','jmi','<div id="MainContent"><div class="post-desc tb_dott"><a href="/ACADEMICS/Examinations/Notices?Notices=iUMkgdMPSUp2LjZvUpDJHQ==">End Semester Examination Instructions</a><span class="date-post">23-Dec-2026</span></div></div>'),
 ('amu','https://www.amucontrollerexams.com/','amu','<div class="card"><div class="card-header text-white bg-amu-green">Notices &amp; Updates</div><div><div class="pb-3"><a href="/page/view/schedule-admission-1797932439">Revised Admission Schedule 2026-27</a></div></div></div>'),
 ('uoh','https://acad.uohyd.ac.in/','uoh','<a class="auto-style140" href="MBA27.html"><span class="auto-style252">Admission Notification :: M.B.A.-2027</span></a>'),
 ('dibrugarh','https://www.dibru.ac.in/categories/notifications','dib','<main><article><time datetime="2026-12-23T10:20:00Z">23rd Dec 2026</time><a href="/posts/ug-examination-schedule">UG Semester Examination Schedule</a></article></main>'),
]
def out(e):
 k,url,mode,doc=e
 return extract(k,url,mode,doc.encode(),TODAY)[0]
# Exact public RTU result row observed 25 Dec 2026 at result_exam_notice.php.
# The institution's original headline spelling and publication date are retained.
RTU_PUBLIC_ROW = """<table><tr><td class="text-danger p-4"><img src="upload/photo/new-icon-gif-2.jpg" style="height:33px;width:33px;">Result of Integrated BBA-MBA 2nd Semester Examiantion, Held in May/June 2026. (Batch: 2025)  <a href="upload/result_exam_notice/1796901818.pdf" class="btn btn-outline-success btn-sm" target="_blank">View</a><br><i class="fa fa-calendar text-dark" aria-hidden="true"></i>  <span class="text-primary">10-Dec-2026</span></td></tr></table>""".encode()
RTU_RESULTS='https://www.rtuassam.ac.in/result_exam_notice.php'
class Test(unittest.TestCase):
 def test_timeout_only_retry_and_exact_public_rtu_row(self):
  for timeout in (TimeoutError('read timed out'),URLError(TimeoutError('connect timed out'))):
   with self.subTest(type=type(timeout).__name__), patch('refresh_notices.fetch_once',side_effect=[timeout,RTU_PUBLIC_ROW]) as f, patch('refresh_notices.time.sleep') as sleep:
    body=fetch('rtu',RTU_RESULTS)
    self.assertEqual(f.call_count,2);sleep.assert_called_once_with(1)
    rows,status=extract('rtu',RTU_RESULTS,'rtu',body,TODAY)
    self.assertEqual((len(rows),status),(1,'recognised'))
    self.assertEqual(rows[0]['url'],'https://www.rtuassam.ac.in/upload/result_exam_notice/1796901818.pdf')
    self.assertEqual(rows[0]['title'],'Result of Integrated BBA-MBA 2nd Semester Examiantion, Held in May/June 2026. (Batch: 2025)')
    self.assertEqual((rows[0]['published'],rows[0]['category']),('2026-12-10','result'))
    feed_path=Path('data/university-notices.json')
    if feed_path.exists():
     feed=validate(json.loads(feed_path.read_text()))
     previous=copy.deepcopy(feed)
     self.assertEqual(merge(feed,[('rtu',rows)],TODAY),0)
     self.assertEqual(feed,previous)
 def test_never_retry_http_denial_rate_limit_or_invalid_content(self):
  errors=[HTTPError(RTU_RESULTS,code,'response',None,None) for code in (403,429,503)]
  errors.extend([URLError('DNS lookup failed'),ValueError('unexpected endpoint or content')])
  for err in errors:
   with self.subTest(error=type(err).__name__), patch('refresh_notices.fetch_once',side_effect=err) as f, patch('refresh_notices.time.sleep') as sleep:
    with self.assertRaises(type(err)):fetch('rtu',RTU_RESULTS)
    f.assert_called_once_with('rtu',RTU_RESULTS);sleep.assert_not_called()
  no_layout=b'<html><body>{{Notice.Headline}}</body></html>'
  with patch('refresh_notices.fetch_once',return_value=no_layout) as f, patch('refresh_notices.time.sleep') as sleep:
   self.assertEqual(extract('rtu',RTU_RESULTS,'rtu',fetch('rtu',RTU_RESULTS),TODAY),([], 'no recognised notice markup'))
   f.assert_called_once_with('rtu',RTU_RESULTS);sleep.assert_not_called()
 def test_two_timeouts_stop_after_second_attempt(self):
  with patch('refresh_notices.fetch_once',side_effect=TimeoutError('timed out')) as f, patch('refresh_notices.time.sleep') as sleep:
   with self.assertRaises(TimeoutError):fetch('rtu',RTU_RESULTS)
   self.assertEqual(f.call_count,2);sleep.assert_called_once_with(1)
 def test_no_retry_after_expired_retry_budget(self):
  with patch('refresh_notices.fetch_once',side_effect=TimeoutError('timed out')) as f, patch('refresh_notices.time.sleep') as sleep, patch('refresh_notices.time.monotonic',side_effect=[0,14]):
   with self.assertRaises(TimeoutError):fetch('rtu',RTU_RESULTS)
   f.assert_called_once_with('rtu',RTU_RESULTS);sleep.assert_not_called()
 def test_incomplete_body_is_retried_but_partial_bytes_never_parsed(self):
  partial=IncompleteRead(b'<a href="private">partial</a>',10)
  with patch('refresh_notices.fetch_once',side_effect=[partial,RTU_PUBLIC_ROW]) as f, patch('refresh_notices.time.sleep') as sleep:
   self.assertEqual(fetch('rtu',RTU_RESULTS),RTU_PUBLIC_ROW)
   self.assertEqual(f.call_count,2);sleep.assert_called_once_with(1)
  with patch('refresh_notices.fetch_once',side_effect=partial) as f, patch('refresh_notices.time.sleep'):
   with self.assertRaises(IncompleteRead):fetch('rtu',RTU_RESULTS)
   self.assertEqual(f.call_count,2)
 def test_failed_http_source_does_not_abort_whole_collector(self):
  # An actual truncated HTTP body previously killed ThreadPoolExecutor.map.
  def fake(k,u):
   if u==GU_COLLEGE:raise IncompleteRead(b'partial',12)
   if u==GU_RESULT_NOTICES:raise HTTPException('malformed response')
   return b'<html><body></body></html>'
  out=io.StringIO()
  with patch('refresh_notices.fetch',side_effect=fake),patch('sys.argv',['refresh_notices.py','--as-of','2026-12-27']),redirect_stdout(out):main()
  text=out.getvalue();self.assertIn('gu / gu-affiliated-exams: IncompleteRead; 0 eligible',text)
  self.assertIn('gu / gu-result-announcements: HTTPException; 0 eligible',text)
  self.assertEqual(sum('eligible' in line for line in text.splitlines()),len(SOURCES))
  self.assertIn('0 novel records; existing verified records retained',text)
 def test_each_layout(self):
  for e in EXAMPLES:
   with self.subTest(e[0]):self.assertEqual(len(out(e)),1)
  self.assertIsNone(out(EXAMPLES[7])[0]['published'])
  self.assertIsNone(out(EXAMPLES[8])[0]['published'])
 def test_foreign_link_and_login(self):
  k,u,m,doc=EXAMPLES[3]
  for host in ['https://example.invalid','https://rtuassam.ac.in.example.invalid','https://rtuassam.ac.in@evil.invalid']:
   self.assertEqual(out((k,u,m,doc.replace('href="','href="'+host))),[])
  self.assertEqual(out((k,u,m,'<a href="/upload/notice/a.pdf">Exam Schedule</a>')),[])
 def test_closed_invalid_date_staleness_and_privacy(self):
  k,u,m,doc=EXAMPLES[3]
  for old,new in [('23-Dec-2026','99-Dec-2026'),('23-Dec-2026','30-Dec-2026'),('23-Dec-2026','23-Dec-2025'),('UG Semester Examination Schedule','Selected candidates and roll numbers Examination Schedule'),('UG Semester Examination Schedule','Examination Schedule student@example.org')]:
   with self.subTest(new): self.assertEqual(out((k,u,m,doc.replace(old,new))),[])
 def test_merge_idempotent_and_keep_existing(self):
  e=EXAMPLES[0];old={'id':'old','title':'Historical notice','kind':'notice','category':'exam','url':'https://example.com/old'}
  feed={'schema':1,'checkedOn':'2026-12-23','universities':{k:{'sources':[],'notices':[]} for k in HOSTS}}
  feed['universities'][e[0]]['notices'].append(old)
  self.assertEqual(merge(feed,[(e[0],out(e))],TODAY),1);validate(feed)
  current=copy.deepcopy(feed)
  self.assertEqual(merge(feed,[(e[0],out(e))],TODAY),0)
  self.assertEqual(feed,current);self.assertIn(old,feed['universities'][e[0]]['notices'])
 def test_public_dibrugarh_json(self):
  good={'title':'Examination fee deadline for B.A. and B.Com.', 'slug':'exam-fee-deadline', 'status':'published','visibility':'Public','published_date':'2026-12-23T23:30:00+00:00','categories':[{'id':1,'slug':'notifications'}]}
  private=dict(good,visibility='Private',slug='not-for-publication')
  deleted=dict(good,deleted_at='2026-12-23T00:00:00Z')
  draft=dict(good,status='draft')
  payload={'current_page':1,'data':[good,private,deleted,draft]}
  rows,_=extract('dibrugarh','https://www.dibru.ac.in/categories/notifications','dib-api',json.dumps(payload).encode(),TODAY)
  self.assertEqual(len(rows),1);self.assertEqual(rows[0]['published'],'2026-12-24')
  self.assertEqual(rows[0]['observedOn'],TODAY.isoformat())
  self.assertEqual(rows[0]['url'],'https://www.dibru.ac.in/posts/exam-fee-deadline')
 def test_other_explicit_dated_notice_not_navigation(self):
  k,u,m,doc=EXAMPLES[3]
  notice=doc.replace('UG Semester Examination Schedule 2026','Notification on change of building access hours')
  result=out((k,u,m,notice))
  self.assertEqual(result[0]['category'],'other')
  self.assertEqual(result[0]['observedOn'],TODAY.isoformat())
  nav=doc.replace('UG Semester Examination Schedule 2026','View all university notices')
  self.assertEqual(out((k,u,m,nav)),[])
 def test_probes_never_publish(self):
  self.assertEqual(extract('gu','https://gauhati.ac.in/results/','probe',b'<a href="/abc.pdf">Results 2026</a>',TODAY)[0],[])
 def test_validate_current_seed(self):
  p=Path('data/university-notices.json')
  if p.exists():validate(json.loads(p.read_text()))
class GuSourceRegression(unittest.TestCase):
 def test_exact_official_college_row_shape(self):
  doc=b'<section id="h.test"><h3><span>24</span><span>-12-2026</span></h3><p class="zfr3Q CDt4Ke">Tentative Programme of FYUGP 7th Semester B.A./B.Sc/B.Com (Regular) Examination, 2026 (For Batch - 2023)</p><a href="https://drive.google.com/file/d/1s5bN9CGAfgy0RFllzJCXA7cnt13KlJnl/view?usp=drive_link"><img></a></section>'
  rows,state=extract('gu',GU_COLLEGE,'gu-college',doc,TODAY)
  self.assertEqual(len(rows),1);self.assertEqual(state,'recognised')
  self.assertEqual(rows[0]['published'],'2026-12-24');self.assertEqual(rows[0]['sourceUrl'],GU_COLLEGE)
  self.assertEqual(rows[0]['url'],'https://drive.google.com/file/d/1s5bN9CGAfgy0RFllzJCXA7cnt13KlJnl/view')
  self.assertEqual(rows[0]['category'],'exam')
  feed=validate(json.loads(Path('data/university-notices.json').read_text()));before=copy.deepcopy(feed)
  self.assertEqual(merge(feed,[('gu',rows)],TODAY),0);self.assertEqual(feed,before)
  for bad in [doc.replace(b'drive.google.com',b'example.invalid'),doc.replace(b'24</span>',b'99</span>'),doc.replace(b'24</span>',b'30</span>'),doc.replace(b'Tentative Programme',b'List of students')]:
   self.assertEqual(extract('gu',GU_COLLEGE,'gu-college',bad,TODAY)[0],[])
  self.assertFalse(allowed('gu','https://sites.google.com/a/other.example/notifications/college/examination'))
  self.assertFalse(allowed('jnu',rows[0]['url']))
  self.assertGreater(body_limit(GU_COLLEGE),body_limit(GU_RESULT_NOTICES))
 def test_exact_result_headline_no_assumed_issue_date(self):
  doc=b'<p class="zfr3Q CDt4Ke"><a href="https://drive.google.com/file/d/1TBLvbrEwIHQHmoLwO6g7octqtyugm3-_/view?usp=drive_link">Revised Result : Examination 2026 Regular (Semester-IV M.Sc Geography [Examination Held in May-Jun 2026]</a></p>'
  rows,status=extract('gu',GU_RESULT_NOTICES,'gu-result-list',doc,TODAY)
  self.assertEqual(len(rows),1);self.assertEqual(rows[0]['category'],'result');self.assertIsNone(rows[0]['published']);self.assertEqual(rows[0]['observedOn'],TODAY.isoformat())
  self.assertEqual(rows[0]['sourceUrl'],GU_RESULT_NOTICES)
  self.assertEqual(extract('gu',GU_RESULT_NOTICES,'gu-result-list',doc.replace(b'Revised Result',b'Individual result'),TODAY)[0],[])
  with self.assertRaises(ValueError):extract('gu','https://example.invalid','gu-result-list',doc,TODAY)
 def test_health_check_no_false_freshness(self):
  feed=validate(json.loads(Path('data/university-notices.json').read_text()));feed.pop('sourceCheck',None);original=copy.deepcopy(feed['universities'])
  now=dt.datetime(2026,12,27,8,0,tzinfo=dt.timezone.utc)
  found=[('gu','gu-affiliated-exams',[],'recognised'),('gu','gu-results',[],'probe-only'),('bhu','bhu-notices',[],'HTTPError')]
  self.assertTrue(record_check(feed,found,now))
  self.assertEqual(feed['universities'],original)
  self.assertEqual(feed['sourceCheck']['campuses']['gu'][1]['status'],'probe-only')
  self.assertFalse(record_check(feed,found,now+dt.timedelta(minutes=59)))
  self.assertTrue(record_check(feed,found,now+dt.timedelta(hours=1)))
  self.assertEqual(feed['sourceCheck']['checkedAt'],'2026-12-27T09:00:00+00:00')
if __name__=='__main__':unittest.main()
