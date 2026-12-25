/* GU Exam Practice: lazy original-practice workspace; no legacy state mutation. */
const ROOT='data/mcq/gu-practice/', MCQ='data/mcq/';
const KEY='pwGuExamAttemptV1', MARKS=[1,2,5,10], MAX=500;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const safeFile=s=>typeof s==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/.test(s);
const getTopic=(p,u,t)=>p?.units?.[u]?.topics?.[t];
const title=x=>typeof x==='string'?x:String(x?.title??'');
function fail(message){throw new Error(message);}
export function validateIndex(raw,papers){
  if(raw?.schema!==1||!Array.isArray(raw.mcq)||!Array.isArray(raw.written)||!Array.isArray(raw.writtenIndex))fail('Invalid GU practice catalogue.');
  const byCode=new Map(papers.map(p=>[p.code,p])),seen=new Set(),files=new Map();
  for(const f of raw.written){if(!safeFile(f.file)||!Number.isInteger(f.count)||f.count<0||files.has(f.file))fail('Invalid written manifest.');files.set(f.file,{count:f.count,seen:0});}
  const check=(e,kind)=>{
    const p=byCode.get(e?.paperCode);
    if(!nonempty(e?.id)||seen.has(e.id)||!p||p.sem!==e.sem||!Number.isInteger(e.unitIdx)||e.unitIdx<0||!Number.isInteger(e.topicIdx)||e.topicIdx<0||!nonempty(title(getTopic(p,e.unitIdx,e.topicIdx))))fail('Unverified or duplicate GU topic metadata.');
    seen.add(e.id);
    const hasAlias=e.legacyPaperCode!==undefined||e.legacySourceRef!==undefined;
    if(hasAlias){
      const aliases={POL010104:'POL4100104MJ','GU26::14':'SEC Panchayati Raj in Practice'};
      if(kind!=='mcq'||p.sem!==1||aliases[p.code]!==e.legacyPaperCode||!nonempty(e.legacySourceRef))fail('Unverified explicit legacy GU alias.');
    }
    if(kind==='mcq'){if(!safeFile(e.chunk))fail('Invalid MCQ chunk.');return {...e,kind,marks:1};}
    if(!MARKS.includes(e.marks)||!files.has(e.file))fail('Invalid written index.');
    files.get(e.file).seen++;return {...e,kind};
  };
  const entries=[...raw.mcq.map(e=>check(e,'mcq')),...raw.writtenIndex.map(e=>check(e,'written'))];
  for(const f of files.values())if(f.seen!==f.count)fail('Written question index count does not match the file manifest.');
  return {entries,byCode,files};
}
export function selectPool(entries,f){
  return entries.filter(e=>e.sem===Number(f.sem)&&(!f.paper||e.paperCode===f.paper)&&(f.unit===''||e.unitIdx===Number(f.unit))&&(f.topic===''||e.topicIdx===Number(f.topic))&&(f.kind==='mixed'||e.kind===f.kind)&&(e.kind==='mcq'||f.marks==='all'||e.marks===Number(f.marks)));
}
export function choose(items,n,order='random',rng=Math.random){
  if(!Number.isInteger(n)||n<1||n>MAX||n>items.length)fail('Choose a question count within the available range.');
  const a=items.slice();
  if(order==='random')for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  else a.sort((x,y)=>x.sem-y.sem||x.paperCode.localeCompare(y.paperCode)||x.unitIdx-y.unitIdx||x.topicIdx-y.topicIdx||x.id.localeCompare(y.id));
  return a.slice(0,n);
}
const validRows=x=>Array.isArray(x)?x:fail('Invalid question file.');
async function json(url,fetcher){const r=await fetcher(url,{cache:'no-cache'});if(!r.ok)fail('Question data is not available right now. Connect once and retry; cached questions may work offline.');return r.json();}
export async function loadSelected(entries,catalogue,fetcher=fetch){
  const mcqs=entries.filter(e=>e.kind==='mcq'),written=entries.filter(e=>e.kind==='written'),mcqRows=new Map(),writtenRows=new Map();
  if(mcqs.length){
    const manifest=await json(MCQ+'manifest.json',fetcher);if(!Array.isArray(manifest.chunks))fail('Invalid MCQ manifest.');
    const chunks=new Map(manifest.chunks.map(c=>[c.file,c]));
    await Promise.all([...new Set(mcqs.map(e=>e.chunk))].map(async name=>{
      const c=chunks.get(name);if(!c||!Array.isArray(c.files)||!c.files.length||!c.files.every(safeFile))fail('Missing indexed MCQ chunk.');
      const rows=(await Promise.all(c.files.map(f=>json(MCQ+f,fetcher).then(validRows)))).flat();
      if(rows.length!==c.count)fail('MCQ chunk count mismatch.');
      const map=new Map();for(const q of rows){if(!nonempty(q.id)||map.has(q.id))fail('Duplicate MCQ identity.');map.set(q.id,q);}mcqRows.set(name,map);
    }));
  }
  await Promise.all([...new Set(written.map(e=>e.file))].map(async name=>{
    const rows=validRows(await json(ROOT+name,fetcher));if(rows.length!==catalogue.files.get(name)?.count)fail('Written question count mismatch.');
    const map=new Map();for(const q of rows){if(!nonempty(q.id)||map.has(q.id))fail('Duplicate written question identity.');map.set(q.id,q);}writtenRows.set(name,map);
  }));
  const stems=new Set();
  return entries.map(e=>{
    const q=(e.kind==='mcq'?mcqRows.get(e.chunk):writtenRows.get(e.file))?.get(e.id),p=catalogue.byCode.get(e.paperCode);
    if(!q||q.sem!==e.sem||!nonempty(q.q)||!nonempty(q.sourceRef))fail('An indexed question cannot be verified.');
    const uniqueAlias=p.displayCode&&catalogue.byCode.size&&[...catalogue.byCode.values()].filter(z=>z.displayCode===p.displayCode).length===1&&q.paperCode===p.displayCode;
    if(e.kind==='mcq'){
      const explicitAlias=e.legacyPaperCode!==undefined;
      const exactLegacy=explicitAlias&&q.sem===1&&q.verified===true&&q.university===undefined&&q.paperCode===e.legacyPaperCode&&q.sourceRef===e.legacySourceRef;
      if(explicitAlias&&!exactLegacy)fail('An explicit legacy GU identity or provenance does not match.');
      if((q.university!==undefined&&q.university!=='gu')||q.paperCode!==p.code&&!uniqueAlias&&!exactLegacy||q.unitIdx!==undefined&&q.unitIdx!==e.unitIdx||q.topicIdx!==undefined&&q.topicIdx!==e.topicIdx||!Array.isArray(q.opts)||q.opts.length!==4||!q.opts.every(nonempty)||new Set(q.opts.map(norm)).size!==4||!Number.isInteger(q.ans)||q.ans<0||q.ans>3||!nonempty(q.exp))fail('MCQ source or options do not match its exact GU index.');
      if(q.university===undefined&&!exactLegacy&&!/\bGU\b|Gauhati University/i.test(q.sourceRef))fail('Unverified legacy GU provenance.');
    }else if(q.paperCode!==p.code||q.unitIdx!==e.unitIdx||q.topicIdx!==e.topicIdx||q.marks!==e.marks||!nonempty(q.answer)||!nonempty(q.explanation))fail('Written question does not match its index.');
    const stem=norm(q.q);if(!stem||stems.has(stem))fail('Duplicate question text detected. No attempt was created; please retry with another selection.');stems.add(stem);
    const meta={id:e.id,sem:e.sem,paperCode:e.paperCode,paperTitle:p.title,unitIdx:e.unitIdx,topicIdx:e.topicIdx,topic:title(getTopic(p,e.unitIdx,e.topicIdx)),kind:e.kind,marks:e.marks,q:q.q,sourceRef:q.sourceRef};
    return e.kind==='mcq'?{...meta,opts:q.opts.slice(),ans:q.ans,explanation:q.exp}:{...meta,answer:q.answer,explanation:q.explanation};
  });
}
export function summarize(session){
  let correct=0,mcq=0,mcqAttempted=0,written=0,writtenAttempted=0,flagged=0;
  for(const q of session.items){const a=session.answers[q.id];if(q.kind==='mcq'){mcq++;if(Number.isInteger(a)&&a>=0&&a<4){mcqAttempted++;if(a===q.ans)correct++;}}else{written++;if(nonempty(a))writtenAttempted++;}if(session.flags[q.id])flagged++;}
  return {correct,mcq,mcqAttempted,written,writtenAttempted,flagged,attempted:mcqAttempted+writtenAttempted,total:session.items.length};
}
const labels=['A','B','C','D'];
export function printHtml(session,key=false){
  if(key&&!session.done)fail('Submit the attempt before viewing the answer key.');
  const s=summarize(session);
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(key?'GU Practice — Answer Key':'GU Practice — Question Paper')+'</title><style>@page{size:A4;margin:16mm}body{font:12pt/1.5 system-ui,sans-serif;color:#19222b;max-width:780px;margin:30px auto;padding:0 14px}header{border-bottom:1px solid #9ba5af;padding-bottom:12px;margin-bottom:20px}h1{font-size:22pt;margin:0}h2{font-size:13pt;margin:0 0 8px}p{margin:5px 0}article{padding:12px 0;border-bottom:1px solid #d6dce1;break-inside:avoid}ol{padding-left:25px}li{padding:2px 0}small{color:#52606d}.print-btn{display:block;margin:12px 0;padding:10px 15px} @media print{body{margin:0;padding:0;max-width:none}.print-btn{display:none}}</style><body><button class="print-btn" type="button">Print / Save as PDF</button><header><h1>Gauhati University · '+(key?'Answer Key':'Practice Question Paper')+'</h1><p>Political World · Original supplementary practice, not an official examination paper</p><p>Semester '+esc(session.sem)+' · '+s.total+' questions · '+s.mcq+' MCQs · '+s.written+' written</p>'+(key?'<p>'+(s.mcq?'MCQ score: '+s.correct+'/'+s.mcq:'Written-only practice')+' · Written answers: compare with model answers; no automatic grade.</p>':'<p>Attempt every question you can. Correct answers and marking guidance are not included. Choose Save as PDF in the print dialog where available; on iPad, use the print preview/share controls.</p>')+'</header>'+session.items.map((q,i)=>'<article><small>'+esc(q.paperTitle)+' · Unit '+(q.unitIdx+1)+' · '+esc(q.topic)+' · '+q.marks+' mark'+(q.marks===1?'':'s')+'</small><h2>'+(i+1)+'. '+esc(q.q)+'</h2>'+(q.kind==='mcq'?'<ol type="A">'+q.opts.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ol>':'')+(key?'<p><strong>'+(q.kind==='mcq'?'Correct option: '+labels[q.ans]+'. '+esc(q.opts[q.ans]):'Model answer: '+esc(q.answer))+'</strong></p><p><strong>Explanation / marking guidance:</strong> '+esc(q.explanation)+'</p><small>'+esc(q.sourceRef)+'</small>':'')+'</article>').join('')+'</body></html>';
}
const css=`
.gu-exam{max-width:940px;margin:auto;min-width:0;color:var(--pw-ink,inherit)}
.gu-exam .gx-card{background:var(--pw-panel,#fff);border:1px solid var(--pw-stroke,#dbe4ec);border-radius:1rem;padding:clamp(.8rem,2vw,1.35rem);margin:.7rem 0;min-width:0}
.dark .gu-exam .gx-card{background:var(--pw-panel,#16181e)}
.gu-exam h2,.gu-exam h3{margin:0 0 .65rem;font-weight:700}.gu-exam h2{font-size:1.2rem}.gu-exam h3{font-size:1rem}
.gu-exam .gx-muted{color:var(--pw-muted,#596575);font-size:.85rem;line-height:1.5}
.gu-exam .gx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.8rem}
.gu-exam label{display:grid;gap:.35rem;min-width:0;font-size:.88rem;font-weight:650}
.gu-exam select,.gu-exam input[type=number],.gu-exam textarea{display:block;width:100%;max-width:100%;min-width:0;border:1px solid var(--pw-stroke,#dbe4ec);border-radius:.65rem;background:var(--pw-panel,#fff);color:inherit;padding:.65rem;font:inherit;min-height:44px}
.dark .gu-exam select,.dark .gu-exam input,.dark .gu-exam textarea{background:var(--pw-panel,#17191f)}
.gu-exam .gx-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.55rem;margin-top:.9rem}
.gu-exam .gx-actions button,.gu-exam .gx-button{border:1px solid var(--pw-stroke,#dbe4ec);background:var(--pw-panel,#fff);color:inherit;border-radius:.7rem;padding:.65rem .9rem;font-weight:650;min-height:44px;max-width:100%}
.dark .gu-exam .gx-actions button,.dark .gu-exam .gx-button{background:var(--pw-panel,#16181e)}
.gu-exam .gx-actions button.gx-primary{background:var(--pw-accent,#166e55);color:white;border-color:transparent}
.gu-exam button:disabled{opacity:.45;cursor:not-allowed}
.gu-exam :is(button,select,input,textarea):focus-visible{outline:2px solid var(--pw-accent,#166e55);outline-offset:2px}
.gu-exam .gx-option{display:flex;align-items:flex-start;gap:.65rem;border:1px solid var(--pw-stroke,#dbe4ec);border-radius:.8rem;padding:.8rem;line-height:1.6;margin:.5rem 0;cursor:pointer;overflow-wrap:anywhere}
.gu-exam .gx-option input{flex:none;margin-top:.3rem;accent-color:var(--pw-accent,#166e55)}
.gu-exam fieldset{border:0;padding:0;margin:0;min-width:0}.gu-exam legend{font-size:1rem;font-weight:680;line-height:1.6;padding:0;width:100%;overflow-wrap:anywhere}
.gu-exam .gx-badge{display:inline-block;border-radius:.5rem;padding:.28rem .5rem;background:var(--pw-accent-soft,#edf7f3);color:var(--pw-accent,#166e55);font-size:.8rem;font-weight:650;margin-right:.3rem}
.gu-exam progress{width:100%;height:8px;accent-color:var(--pw-accent,#166e55)}
.gu-exam textarea{min-height:9rem;resize:vertical}
.gu-exam .gx-review{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6}
.gu-exam .gx-warning{font-size:.85rem;line-height:1.5;margin:.7rem 0;color:var(--pw-muted,#596575)}
@media(max-width:520px){.gu-exam .gx-grid{grid-template-columns:1fr}.gu-exam .gx-actions>button{flex:1 1 114px}}
`;
let instance=null,cachedIndex=null;
function restore(papers){
  try{
    const s=JSON.parse(localStorage.getItem(KEY)||'null');if(!s||s.schema!==1||!Array.isArray(s.items)||!s.items.length||s.items.length>MAX||!s.answers||!s.flags||typeof s.done!=='boolean'||!Number.isInteger(s.idx))return null;
    const by=new Map(papers.map(p=>[p.code,p])),seen=new Set();
    for(const q of s.items){const p=by.get(q.paperCode);if(!p||p.sem!==q.sem||!nonempty(q.id)||seen.has(q.id)||!nonempty(q.q)||!nonempty(q.explanation)||!Number.isInteger(q.unitIdx)||q.unitIdx<0||!Number.isInteger(q.topicIdx)||q.topicIdx<0||!nonempty(title(getTopic(p,q.unitIdx,q.topicIdx)))||!nonempty(q.sourceRef)||!nonempty(q.paperTitle)||!nonempty(q.topic))return null;seen.add(q.id);if(q.kind==='mcq'&&(q.marks!==1||!Array.isArray(q.opts)||q.opts.length!==4||!q.opts.every(nonempty)||!Number.isInteger(q.ans)||q.ans<0||q.ans>3)||q.kind==='written'&&(!nonempty(q.answer)||!MARKS.includes(q.marks))||!['mcq','written'].includes(q.kind))return null;}
    s.idx=Math.max(0,Math.min(s.items.length-1,s.idx));s.answers=Object.assign(Object.create(null),s.answers);s.flags=Object.assign(Object.create(null),s.flags);return s;
  }catch(_){return null;}
}
function persist(s){try{localStorage.setItem(KEY,JSON.stringify(s));return true;}catch(_){return false;}}
function popupPrint(s,key,status){
  try{const w=window.open('','_blank');if(!w){status('Your browser blocked the print window. Allow pop-ups and retry.');return;}w.document.open();w.document.write(printHtml(s,key));w.document.close();w.opener=null;w.document.querySelector('.print-btn')?.addEventListener('click',()=>w.print());setTimeout(()=>{try{w.focus();w.print();}catch(_){}},250);}catch(_){status('Printing could not open. Retry using your browser print controls.');}
}
export async function mount(host,{papers,semester=1,onExit=()=>{}}){
  if(!host?.isConnected)return;
  if(!document.getElementById('pwGuExamCss')){const style=document.createElement('style');style.id='pwGuExamCss';style.textContent=css;document.head.append(style);}
  if(!instance){instance={session:restore(papers),filters:{sem:String(Number(semester)||1),paper:'',unit:'',topic:'',kind:'mcq',marks:'all',count:20,order:'random'},confirm:false,error:'',busy:false};}
  const model=instance,generation=(model.generation||0)+1;model.generation=generation;model.busy=false;
  const alive=()=>host.isConnected&&model.generation===generation;
  let localCatalogue=cachedIndex;
  const say=m=>{model.error=m;const x=host.querySelector('[data-gx-status]');if(x)x.textContent=m;};
  const focusQ=()=>host.querySelector('[data-gx-question]')?.focus();
  const save=()=>{if(!persist(model.session))say('Device storage is unavailable or full. Keep this page open to retain the attempt.');};
  const button=(id,text,primary=false,disabled=false)=>'<button type="button" data-gx="'+id+'"'+(primary?' class="gx-primary"':'')+(disabled?' disabled':'')+'>'+esc(text)+'</button>';
  const select=(id,value,opts,disabled=false)=>'<select data-gx-field="'+id+'"'+(disabled?' disabled':'')+'>'+opts.map(([v,t])=>'<option value="'+esc(v)+'"'+(String(v)===String(value)?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>';
  const wrap=(body)=>'<section class="gu-exam" aria-label="GU exam practice"><div class="gx-actions">'+button('exit','← All MCQs')+'</div><p data-gx-status role="status" class="gx-warning">'+esc(model.error)+'</p>'+body+'</section>';
  const render=()=>{
    if(!alive())return;
    const s=model.session,f=model.filters;
    if(s){
      const q=s.items[s.idx],stat=summarize(s),a=s.answers[q.id],flag=!!s.flags[q.id];
      const choices=q.kind==='mcq'?'<fieldset><legend tabindex="-1" data-gx-question>'+esc((s.idx+1)+'. '+q.q)+'</legend>'+q.opts?.map((o,i)=>'<label class="gx-option"><input type="radio" name="gx-option" value="'+i+'"'+(a===i?' checked':'')+'><span>'+labels[i]+'. '+esc(o)+'</span></label>').join('')+'</fieldset>':'';
// Written answer controls intentionally not shown during MCQ; review key only after finish.
      const navOptions=s.items.map((v,i)=>[i,(i+1)+'. '+(s.flags[v.id]?'Flagged · ':'')+((v.kind==='mcq'?Number.isInteger(s.answers[v.id]):nonempty(s.answers[v.id]))?'Answered':'Not answered')]);
      const nav='<label>Go to question'+select('jump',s.idx,navOptions)+'</label><div class="gx-actions">'+button('prev','Previous',false,s.idx===0)+button('next','Next',true,s.idx===s.items.length-1)+'</div>';
      const meta='<p class="gx-muted">'+esc(q.paperTitle)+' · Unit '+(q.unitIdx+1)+' · '+esc(q.topic)+'</p><p><span class="gx-badge">'+esc(q.kind==='mcq'?'MCQ':q.marks+' mark'+(q.marks===1?'':'s')+' written')+'</span><span class="gx-badge">'+(s.idx+1)+' / '+stat.total+'</span></p>';
      if(!s.done){
        host.innerHTML=wrap('<div class="gx-card"><h2>GU exam practice</h2><p class="gx-muted">'+stat.attempted+' of '+stat.total+' answered · '+stat.flagged+' flagged</p><progress value="'+stat.attempted+'" max="'+stat.total+'" aria-label="Attempt progress"></progress>'+meta+(q.kind==='mcq'?choices:'<h3 tabindex="-1" data-gx-question>'+esc((s.idx+1)+'. '+q.q)+'</h3><label>Your written answer<textarea maxlength="6000" data-gx-write placeholder="Write your response here…">'+esc(typeof a==='string'?a:'')+'</textarea></label>')+'<div class="gx-actions">'+button('flag',flag?'✓ Flagged':'Flag for review')+button('clear','Clear answer')+'</div>'+nav+'<div class="gx-actions">'+button('print','Question PDF / Print')+button('finish','Finish attempt',true)+'</div>'+(model.confirm?'<div class="gx-card" role="region" aria-label="Confirm submission"><h3>Submit this attempt?</h3><p>'+stat.attempted+' answered; '+(stat.total-stat.attempted)+' unanswered. Answers and explanations become available after submission.</p><div class="gx-actions">'+button('cancel','Keep working')+button('submit','Submit and view answers',true)+'</div></div>':'')+'</div>');
      }else{
        const your=q.kind==='mcq'?(Number.isInteger(a)&&q.opts[a]!==undefined?labels[a]+'. '+q.opts[a]:'Not answered'):(nonempty(a)?a:'Not attempted');
        const verdict=q.kind==='mcq'?(a===q.ans?'Correct':Number.isInteger(a)?'Incorrect':'Not answered'):'Self-assess';
        host.innerHTML=wrap('<div class="gx-card"><h2>Attempt complete</h2><p><strong>'+(stat.mcq?'MCQ score: '+stat.correct+' / '+stat.mcq:'Written-only practice')+'</strong> · '+stat.mcqAttempted+' MCQs attempted</p><p class="gx-muted">Written: '+stat.writtenAttempted+' / '+stat.written+' attempted. Compare your response with the model and marking guidance; written answers are not automatically graded.</p><div class="gx-actions">'+button('print','Question PDF')+button('key','Answer key / Print',true)+button('new','New practice set')+'</div></div><div class="gx-card">'+meta+'<h3 tabindex="-1" data-gx-question>'+esc((s.idx+1)+'. '+q.q)+'</h3><p class="gx-badge">'+esc(verdict)+'</p><p class="gx-review"><strong>Your answer:</strong> '+esc(your)+'</p><p class="gx-review"><strong>'+(q.kind==='mcq'?'Correct answer:':'Model answer:')+'</strong> '+esc(q.kind==='mcq'?labels[q.ans]+'. '+q.opts[q.ans]:q.answer)+'</p><p class="gx-review"><strong>Explanation / marking points:</strong> '+esc(q.explanation)+'</p><p class="gx-muted">'+esc(q.sourceRef)+'</p>'+nav+'</div>');
      }
    }else if(!localCatalogue){
      host.innerHTML=wrap('<div class="gx-card"><h2>GU exam practice</h2><p role="status">'+(model.busy?'Loading the GU practice catalogue…':'Practice catalogue is unavailable. Connect once to load it, then cached sets can work offline.')+'</p>'+(!model.busy?'<div class="gx-actions">'+button('retry','Retry',true)+'</div>':'')+'</div>');
    }else{
      const allP=papers.filter(p=>p.sem===Number(f.sem)),paper=allP.find(p=>p.code===f.paper),unit=paper?.units?.[Number(f.unit)];
      const pool=selectPool(localCatalogue.entries,f),mcqCount=pool.filter(q=>q.kind==='mcq').length,writtenCount=pool.length-mcqCount;
      const breakdown=MARKS.map(m=>m+'M: '+pool.filter(x=>x.kind==='written'&&x.marks===m).length).join(' · ');
      const count=Number(f.count),valid=Number.isInteger(count)&&count>=1&&count<=MAX&&count<=pool.length;
      host.innerHTML=wrap('<div class="gx-card"><h2>GU exam practice</h2><p class="gx-muted">Choose a semester, paper and exact syllabus topic. Original practice questions, not official PYQs.</p><div class="gx-grid"><label>Semester'+select('sem',f.sem,Array.from({length:8},(_,i)=>[i+1,'Semester '+(i+1)]))+'</label><label>Paper'+select('paper',f.paper,[['','All papers'],...allP.map(p=>[p.code,p.title+' · '+(p.displayCode||p.code)])])+'</label><label>Unit'+select('unit',f.unit,[['','All units'],...(paper?.units||[]).map((u,i)=>[i,'Unit '+(i+1)+' · '+u.title])],!paper)+'</label><label>Topic'+select('topic',f.topic,[['','All topics'],...(f.unit===''?[]:unit?.topics||[]).map((t,i)=>[i,title(t)])],!paper||f.unit==='')+'</label><label>Question type'+select('kind',f.kind,[['mcq','MCQs'],['written','Written'],['mixed','MCQs + written']])+'</label><label>Written marks'+select('marks',f.marks,[['all','All marks'],...MARKS.map(m=>[m,m+' mark'+(m===1?'':'s')])],f.kind==='mcq')+'</label><label>Question count<input type="number" min="1" max="'+Math.min(MAX,Math.max(1,pool.length))+'" value="'+esc(f.count)+'" data-gx-field="count" inputmode="numeric"></label><label>Question order'+select('order',f.order,[['random','Random set'],['ordered','Syllabus order']])+'</label></div><div data-gx-available aria-live="polite"><p><strong>'+pool.length+' available</strong> · '+mcqCount+' MCQs · '+writtenCount+' written</p>'+(f.kind!=='mcq'?'<p class="gx-muted">'+esc(breakdown)+'</p>':'')+'<p class="gx-muted">'+(pool.length===0?'No exact indexed questions for this selection yet.':valid?'Choose up to '+Math.min(MAX,pool.length)+' questions.':'Enter a count between 1 and '+Math.min(MAX,pool.length)+'.')+'</p></div><div class="gx-actions">'+button('start',model.busy?'Loading selected questions…':'Start practice',true,!valid||model.busy)+'</div><p class="gx-muted">Only exact GU syllabus mappings appear here. Cached catalogue availability is not a guarantee every selected question file is cached offline.</p></div>');
    }
    const field=host.querySelectorAll('[data-gx-field]');field.forEach(el=>el.addEventListener('change',()=>{
      const k=el.dataset.gxField;
      if(k==='jump'&&model.session){model.session.idx=Number(el.value);model.confirm=false;save();render();focusQ();return;}
      f[k]=k==='count'?Number(el.value):el.value;
      if(k==='sem'){f.paper='';f.unit='';f.topic='';}if(k==='paper'){f.unit='';f.topic='';}if(k==='unit')f.topic='';
      if(k==='kind'&&f.kind==='mcq')f.marks='all';if(k!=='count'){const n=selectPool(localCatalogue.entries,f).length;if(n&&f.count>n)f.count=Math.min(n,MAX);}
      if(k==='count'){const total=selectPool(localCatalogue.entries,f).length;const start=host.querySelector('[data-gx="start"]');const valid=Number.isInteger(f.count)&&f.count>=1&&f.count<=MAX&&f.count<=total;if(start)start.disabled=!valid||model.busy;const help=host.querySelector('[data-gx-available] .gx-muted');if(help&&total)help.textContent=valid?'Choose up to '+Math.min(MAX,total)+' questions.':'Enter a count between 1 and '+Math.min(MAX,total)+'.';return;}
      render();host.querySelector('[data-gx-field="'+k+'"]')?.focus();
    }));
    if(s&&!s.done){
      const refreshJump=()=>{const option=host.querySelector('[data-gx-field="jump"]')?.options[s.idx];const q=s.items[s.idx],answered=q.kind==='mcq'?Number.isInteger(s.answers[q.id]):nonempty(s.answers[q.id]);if(option)option.textContent=(s.idx+1)+'. '+(s.flags[q.id]?'Flagged · ':'')+(answered?'Answered':'Not answered');};
      host.querySelectorAll('input[name="gx-option"]').forEach(el=>el.addEventListener('change',()=>{s.answers[s.items[s.idx].id]=Number(el.value);save();refreshJump();const n=summarize(s),progress=host.querySelector('progress');if(progress)progress.value=n.attempted;const p=host.querySelector('progress')?.previousElementSibling;if(p)p.textContent=n.attempted+' of '+n.total+' answered · '+n.flagged+' flagged';}));
      const ta=host.querySelector('[data-gx-write]');ta?.addEventListener('input',()=>{s.answers[s.items[s.idx].id]=ta.value;save();refreshJump();const n=summarize(s),p=host.querySelector('progress');if(p){p.value=n.attempted;p.previousElementSibling.textContent=n.attempted+' of '+n.total+' answered · '+n.flagged+' flagged';}});
    }
    host.querySelectorAll('[data-gx]').forEach(el=>el.addEventListener('click',async()=>{
      const action=el.dataset.gx;model.error='';
      if(action==='exit'){onExit();return;}
      if(action==='retry'){await load();return;}
      if(action==='start'){
        if(model.busy)return;model.busy=true;render();
        try{const picked=choose(selectPool(localCatalogue.entries,f),Number(f.count),f.order);const items=await loadSelected(picked,localCatalogue);
          if(!alive())return;model.session={schema:1,sem:Number(f.sem),items,answers:Object.create(null),flags:Object.create(null),idx:0,done:false};save();model.confirm=false;model.busy=false;render();focusQ();
        }catch(e){if(!alive())return;model.busy=false;model.error=e.message||'Could not load questions.';render();}return;
      }
      if(!s)return;
      if(action==='print'||action==='key'){popupPrint(s,action==='key',say);return;}
      if(action==='new'&&s.done){model.session=null;model.confirm=false;try{localStorage.removeItem(KEY);}catch(_){}await load();return;}
      if(action==='prev'||action==='next'){s.idx=Math.max(0,Math.min(s.items.length-1,s.idx+(action==='next'?1:-1)));model.confirm=false;}
      else if(action==='flag'&&!s.done){s.flags[s.items[s.idx].id]=!s.flags[s.items[s.idx].id];model.confirm=false;}
      else if(action==='clear'&&!s.done){delete s.answers[s.items[s.idx].id];model.confirm=false;}
      else if(action==='finish'&&!s.done){model.confirm=true;}
      else if(action==='cancel'){model.confirm=false;}
      else if(action==='submit'&&model.confirm&&!s.done){s.done=true;s.idx=0;model.confirm=false;}
      save();render();
      if(action==='finish')host.querySelector('[data-gx="cancel"]')?.focus();else if(['prev','next','submit','clear'].includes(action))focusQ();else host.querySelector('[data-gx="'+action+'"]')?.focus();
    }));
  };
  async function load(){
    if(model.session){render();return;}
    model.busy=true;render();
    try{const received=validateIndex(await json(ROOT+'manifest.json',fetch),papers);if(!alive())return;localCatalogue=cachedIndex=received;model.error='';const n=selectPool(localCatalogue.entries,model.filters).length;if(n&&model.filters.count>n)model.filters.count=Math.min(n,MAX);}
    catch(e){if(!alive())return;model.error=e.message||'Unable to load catalogue.';localCatalogue=null;}
    model.busy=false;render();
  }
  if(model.session||localCatalogue)render();else await load();
}
