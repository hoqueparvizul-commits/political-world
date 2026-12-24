/* Political World study planner and revision: private, device-local learning tools. */
(function(root){
  'use strict';
  const KEY='pw_learning_workspace_v1', MAX_CARDS=2500;
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const localDay=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const serialDay=d=>Date.parse(d+'T00:00:00Z')/86400000;
  const validDay=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(serialDay(d))&&new Date(serialDay(d)*86400000).toISOString().slice(0,10)===d;
  const plusDays=(d,n)=>new Date((serialDay(d)+n)*86400000).toISOString().slice(0,10);
  const dayLabel=d=>new Date(d+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
  const empty=()=>({version:1,cards:[],plans:[]});
  const boundedText=(s,n)=>typeof s==='string'&&s.length<=n&&s.trim().length>0;
  function validRef(x){return x&&boundedText(x.code,200)&&Number.isInteger(x.unit)&&x.unit>=0&&x.unit<60&&boundedText(x.topic,400);}
  function validate(data){
    if(!data||data.version!==1||!Array.isArray(data.cards)||data.cards.length>MAX_CARDS||!Array.isArray(data.plans)||data.plans.length>200)throw new Error('Study planner or revision data is damaged.');
    const unique=new Set();
    for(const c of data.cards){
      if(!c||!boundedText(c.id,500)||unique.has(c.id)||!boundedText(c.campus,100)||!boundedText(c.question,500)||!boundedText(c.answer,2000)||!validDay(c.due)||!Number.isInteger(c.interval)||c.interval<0||c.interval>365||!Number.isInteger(c.reviews)||c.reviews<0||!Number.isInteger(c.lapses)||c.lapses<0||(c.source!=null&&!validRef(c.source)))throw new Error('A revision card is damaged.');
      unique.add(c.id);
    }
    const planIds=new Set();
    for(const p of data.plans){
      if(!p||!boundedText(p.id,200)||planIds.has(p.id)||!Number.isInteger(p.daily)||p.daily<1||p.daily>50||!Array.isArray(p.completed)||p.completed.length>10000||p.completed.some(x=>!boundedText(x,1000))||(p.pin!=null&&(!validDay(p.pin.date)||!boundedText(p.pin.text,1000))))throw new Error('A study plan is damaged.');
      if(p.today!=null&&(!validDay(p.today.date)||!Array.isArray(p.today.ids)||p.today.ids.length>50||p.today.ids.some(x=>!boundedText(x,1000))))throw new Error('A daily target is damaged.');
      planIds.add(p.id);
    }
    return data;
  }
  function load(){try{return validate(JSON.parse(root.localStorage.getItem(KEY)||'null'));}catch(_){return empty();}}
  function save(data){try{root.localStorage.setItem(KEY,JSON.stringify(validate(data)));return true;}catch(_){return false;}}
  const newCard=(campus,question,answer,source=null,today=localDay())=>({id:(root.crypto?.randomUUID?.()||('card-'+Date.now()+'-'+Math.random().toString(36).slice(2))),campus,question,answer,source,due:today,interval:0,reviews:0,lapses:0});
  function schedule(card,rating,today=localDay()){
    if(!['again','hard','good','easy'].includes(rating)||!validDay(today))throw new Error('Invalid review rating.');
    const prev=card.interval;
    const next=rating==='again'?1:rating==='hard'?Math.max(1,Math.ceil(prev*1.2)):rating==='good'?(prev?Math.max(prev+1,Math.ceil(prev*2)):3):(prev?Math.max(prev+2,Math.ceil(prev*3)):7);
    const interval=Math.min(365,next);
    return {...card,due:plusDays(today,interval),interval,reviews:card.reviews+1,lapses:card.lapses+Number(rating==='again')};
  }
  const dueCards=(cards,campus,today=localDay())=>cards.filter(c=>c.campus===campus&&c.due<=today).sort((a,b)=>a.due.localeCompare(b.due)||b.lapses-a.lapses||a.id.localeCompare(b.id));
  function planTopics(papers,sem){
    const items=[],seen=new Set();
    for(const p of papers.filter(p=>Number(p.sem)===Number(sem)))for(const [unit,u] of (p.units||[]).entries()){
      const topics=(Array.isArray(u.topics)?u.topics:[]).filter(x=>boundedText(x,400));
      for(const topic of (topics.length?topics:[u.title||('Unit '+(unit+1))])){
        const id=JSON.stringify([p.code,unit,topic]);
        if(seen.has(id))continue;seen.add(id);items.push({id,code:p.code,unit,topic,paper:p.title,isUnitOnly:!topics.length});
      }
    }
    return items;
  }
  function targets(plan,items,pins,today=localDay()){
    const completed=new Set(plan.completed),remaining=items.filter(t=>!completed.has(t.id));
    const selected=plan.pin&&plan.pin.date>=today&&Array.isArray(pins[plan.pin.date])&&pins[plan.pin.date].includes(plan.pin.text)?plan.pin:null;
    const days=selected?Math.max(1,serialDay(selected.date)-serialDay(today)+1):null;
    const needed=days?Math.ceil(remaining.length/days):plan.daily;
    const count=Math.min(50,Math.max(1,needed));
    // Keep today's already completed tasks visible and preserve the generated target on reload.
    const stable=plan.today?.date===today?plan.today.ids.map(id=>items.find(x=>x.id===id)).filter(Boolean):[];
    const stableIds=new Set(stable.map(x=>x.id));
    return {selected,days,remaining:remaining.length,needed,count,todayItems:[...stable,...remaining.filter(t=>!stableIds.has(t.id))].slice(0,Math.max(count,stable.length))};
  }
  // A native dialog makes background controls inert; explicitly wrap Tab at both ends
  // so keyboard and switch users do not lose focus to browser chrome.
  function trapCardTab(dialog,event){
    if(event.key!=='Tab')return;
    const controls=Array.from(dialog.querySelectorAll('button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[href]')).filter(el=>!el.hidden&&el.tabIndex>=0&&el.getClientRects().length);
    if(!controls.length){event.preventDefault();return;}
    const first=controls[0],last=controls[controls.length-1],active=dialog.ownerDocument.activeElement;
    if((event.shiftKey&&(active===first||!controls.includes(active)))||(!event.shiftKey&&(active===last||!controls.includes(active)))){
      event.preventDefault();(event.shiftKey?last:first).focus();
    }
  }
  function openCardEditor({campus,question='',answer='',source=null,editing=null,onSave=()=>{}}){
    const dialog=document.createElement('dialog');dialog.className='pw-learning-dialog';dialog.setAttribute('aria-label',editing?'Edit revision card':'Create revision card');
    dialog.innerHTML='<form><div class="pw-learning-head"><h2>'+ (editing?'Edit flashcard':'New flashcard') +'</h2><button type="button" class="pw-button" data-lc-cancel aria-label="Close flashcard editor">×</button></div><label>Question<textarea data-lc-question maxlength="500" rows="3" required></textarea></label><label>Answer<textarea data-lc-answer maxlength="2000" rows="5" required></textarea></label>'+(source?'<p class="pw-muted">Linked to '+esc(source.topic)+'. Edit the answer into a concise recall cue before saving.</p>':'<p class="pw-muted">Use one fact or concept per card.</p>')+'<p data-lc-message role="status"></p><div class="pw-learning-actions"><button type="button" class="pw-button" data-lc-cancel>Cancel</button><button type="submit" class="pw-button pw-button-primary">Save flashcard</button></div></form>';
    const q=dialog.querySelector('[data-lc-question]'),a=dialog.querySelector('[data-lc-answer]');q.value=question;a.value=answer;
    dialog.addEventListener('keydown',event=>trapCardTab(dialog,event));
    dialog.querySelectorAll('[data-lc-cancel]').forEach(b=>b.onclick=()=>dialog.close());
    dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const data=load();const question=q.value.trim(),answer=a.value.trim(),message=dialog.querySelector('[data-lc-message]');
      if(!question||!answer){message.textContent='Enter both a question and an answer.';return;}
      if(!editing&&data.cards.length>=MAX_CARDS){message.textContent='You have reached this device’s 2,500-card limit. Delete an old card first.';return;}
      if(data.cards.some(c=>c.id!==editing?.id&&c.campus===campus&&c.question.toLowerCase()===question.toLowerCase()&&c.answer.toLowerCase()===answer.toLowerCase())){message.textContent='This flashcard already exists.';return;}
      if(editing)data.cards=data.cards.map(c=>c.id===editing.id?{...c,question,answer}:c);else data.cards.push(newCard(campus,question,answer,source));if(!save(data)){message.textContent='Could not save on this device. Your current text is unchanged.';return;}
      dialog.close();onSave();
    };
    const opener=document.activeElement;dialog.addEventListener('close',()=>{dialog.remove();if(opener?.isConnected)opener.focus({preventScroll:true});});
    document.body.append(dialog);dialog.showModal();q.focus();
  }
  function sourceButton(container,{campus,code,unit,title,notify}){
    const body=container.querySelector('.unit-note-reading'),tools=container.querySelector('.pw-topic-topbar');if(!body||!tools||container.querySelector('[data-pw-create-flashcard]'))return;
    const b=document.createElement('button');b.type='button';b.className='pw-button';b.dataset.pwCreateFlashcard='';b.textContent='Create flashcard';
    let selected='';
    b.addEventListener('pointerdown',()=>{const sel=document.getSelection();selected=sel&&sel.anchorNode&&sel.focusNode&&body.contains(sel.anchorNode)&&body.contains(sel.focusNode)?sel.toString().trim():'';});
    b.onclick=()=>{
      const actual=selected||Array.from(body.querySelectorAll('p,li')).map(n=>n.textContent.trim()).find(t=>t.length>=45)||'';
      const answer=actual.length>700?(actual.slice(0,700).replace(/\s+\S*$/,'')+'…'):actual;
      const titleSafe=String(title).slice(0,400);
      openCardEditor({campus,question:'What is a key point about '+titleSafe+'?',answer,source:{code,unit,topic:titleSafe},onSave:()=>notify?.('Flashcard saved for revision today')});selected='';
    };
    tools.append(b);
  }
  function glossaryCards(papers,sem,campus){
    const results=[];
    for(const p of papers.filter(p=>Number(p.sem)===Number(sem)))for(const [unit,u] of (p.units||[]).entries()){
      for(const g of (u.glossary||[])){if(boundedText(g.term,400)&&boundedText(g.def,2000))results.push({question:'Define '+g.term,answer:g.def,source:{code:p.code,unit,topic:String(u.title||('Unit '+(unit+1))).slice(0,400),isUnitOnly:true}});}
    }return results;
  }
  function mountRevision(host,{campus,semester,papers,open,notify}){
    if(!host)return;
    let reveal=false,mode='review',cursorId=null,deckLimit=30;
    const paint=()=>{
      const data=load(),mine=data.cards.filter(c=>c.campus===campus),due=dueCards(data.cards,campus),card=due.find(c=>c.id===cursorId)||due[0];
      cursorId=card?.id||null;
      const review=card?'<article class="pw-learning-card" aria-label="Current flashcard"><p class="pw-learning-eyebrow">'+esc(card.source?.topic||'Personal card')+'</p><h3>'+esc(card.question)+'</h3>'+(reveal?'<p class="pw-learning-answer">'+esc(card.answer)+'</p><p class="pw-muted">How well did you recall it? This sets the next review day.</p><div class="pw-learning-ratings">'+[['again','Again · 1d'],['hard','Hard'],['good','Good'],['easy','Easy']].map(([v,t])=>'<button type="button" class="pw-button" data-lc-rating="'+v+'">'+t+'</button>').join('')+'</div>':'<button type="button" class="pw-button pw-button-primary" data-lc-reveal>Reveal answer</button>')+(card.source?'<button type="button" class="pw-button" data-lc-source>Open linked note</button>':'')+'</article>':'<p class="pw-muted">'+(mine.length?'You’re caught up for today. Review cards as they become due.':'Create your first flashcard from a note or write your own.')+'</p>';
      const deck=mine.length?'<ul class="pw-learning-deck">'+mine.slice(0,deckLimit).map(c=>'<li><div><strong>'+esc(c.question)+'</strong><small>Next review '+esc(dayLabel(c.due))+' · '+c.reviews+' reviews</small></div><div class="pw-learning-actions"><button type="button" class="pw-button" data-lc-edit="'+esc(c.id)+'">Edit</button><button type="button" class="pw-button" data-lc-delete="'+esc(c.id)+'" aria-label="Delete flashcard '+esc(c.question)+'">Delete</button></div></li>').join('')+'</ul>'+(mine.length>deckLimit?'<button type="button" class="pw-button" data-lc-more>Show more cards</button>':''):'<p class="pw-muted">No cards saved yet.</p>';
      host.innerHTML='<div class="pw-learning-head"><div><h2>Smart revision</h2><p class="pw-muted">'+due.length+' due today · '+mine.length+' saved</p></div><button type="button" class="pw-button" data-lc-add>New card</button></div><div class="pw-learning-tabs" role="group" aria-label="Revision view"><button type="button" class="pw-button" data-lc-mode="review" aria-pressed="'+String(mode==='review')+'">Review</button><button type="button" class="pw-button" data-lc-mode="deck" aria-pressed="'+String(mode==='deck')+'">My cards</button></div>'+(mode==='review'?review:deck)+'<button type="button" class="pw-button" data-lc-import>Import semester '+semester+' glossary</button><p class="pw-learning-status" role="status"></p>';
      host.querySelector('[data-lc-import]').onclick=()=>{const known=new Set(data.cards.filter(c=>c.campus===campus).map(c=>JSON.stringify([c.question.toLowerCase(),c.answer.toLowerCase()])));let added=0;
        for(const c of glossaryCards(papers,semester,campus)){const key=JSON.stringify([c.question.toLowerCase(),c.answer.toLowerCase()]);if(known.has(key)||data.cards.length>=MAX_CARDS)continue;known.add(key);data.cards.push(newCard(campus,c.question,c.answer,c.source));added++;}
        if(added&&!save(data)){host.querySelector('.pw-learning-status').textContent='Could not save imported cards.';return;}paint();host.querySelector('.pw-learning-status').textContent=added?added+' existing glossary cards added to your review deck.':'No additional glossary cards are available for this semester.';};
      host.querySelector('[data-lc-more]')?.addEventListener('click',()=>{deckLimit+=30;paint();});
      host.querySelectorAll('[data-lc-edit]').forEach(b=>b.onclick=()=>{const card=mine.find(c=>c.id===b.dataset.lcEdit);if(card)openCardEditor({campus,question:card.question,answer:card.answer,source:card.source,editing:card,onSave:()=>{paint();(Array.from(host.querySelectorAll('[data-lc-edit]')).find(el=>el.dataset.lcEdit===card.id)||host.querySelector('[data-lc-add]'))?.focus({preventScroll:true});}});});
      host.querySelector('[data-lc-add]').onclick=()=>openCardEditor({campus,onSave:()=>{paint();host.querySelector('[data-lc-add]')?.focus({preventScroll:true});notify?.('Flashcard saved');}});
      host.querySelectorAll('[data-lc-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.lcMode;reveal=false;paint();host.querySelector('[data-lc-mode="'+mode+'"]')?.focus();});
      host.querySelector('[data-lc-reveal]')?.addEventListener('click',()=>{reveal=true;paint();host.querySelector('[data-lc-rating]')?.focus();});
      host.querySelectorAll('[data-lc-rating]').forEach(b=>b.onclick=()=>{const next=schedule(card,b.dataset.lcRating);data.cards=data.cards.map(c=>c.id===card.id?next:c);if(!save(data)){host.querySelector('.pw-learning-status').textContent='Could not save your review.';return;}reveal=false;cursorId=null;paint();host.querySelector('.pw-learning-status').textContent='Next review: '+dayLabel(next.due)+'.';(host.querySelector('[data-lc-reveal]')||host.querySelector('[data-lc-mode="review"]'))?.focus();});
      host.querySelector('[data-lc-source]')?.addEventListener('click',()=>open(card.source));
      host.querySelectorAll('[data-lc-delete]').forEach(b=>b.onclick=()=>{if(!root.confirm('Delete this flashcard?'))return;data.cards=data.cards.filter(c=>c.id!==b.dataset.lcDelete);if(save(data))paint();else host.querySelector('.pw-learning-status').textContent='Could not remove this card.';});
    };paint();
  }
  function mountPlanner(host,{campus,semester,papers,readPins,open}){
    if(!host)return;
    const id=campus+'|'+semester,items=planTopics(papers,semester);
    const paint=(message='',regenerate=false)=>{
      const data=load(),pins=readPins(),today=localDay();
      let p=data.plans.find(x=>x.id===id);if(!p){p={id,daily:3,completed:[],pin:null,today:null};data.plans.push(p);}
      if(p.pin&&(p.pin.date<today||!Array.isArray(pins[p.pin.date])||!pins[p.pin.date].includes(p.pin.text))){p.pin=null;p.today=null;}if(regenerate)p.today=null;
      const calc=targets(p,items,pins,today);
      // Once all topics are complete, keep today's completed tasks for visible achievement.
      if(!p.today||p.today.date!==today){p.today={date:today,ids:calc.todayItems.map(x=>x.id)};save(data);}
      const pinOptions=Object.entries(pins).filter(([d])=>validDay(d)&&d>=today).sort(([a],[b])=>a.localeCompare(b)).flatMap(([date,list])=>list.map(text=>({date,text})));
      const sel=calc.selected?pinOptions.findIndex(x=>x.date===calc.selected.date&&x.text===calc.selected.text):-1;
      const selectedTasks=p.today.ids.map(id=>items.find(x=>x.id===id)).filter(Boolean);
      const doneToday=selectedTasks.filter(t=>p.completed.includes(t.id)).length;
      host.innerHTML='<div class="pw-learning-head"><div><h2>Study planner</h2><p class="pw-muted">Semester '+semester+' · '+calc.remaining+' topics remaining</p></div><span class="pw-learning-badge">'+doneToday+'/'+selectedTasks.length+' today</span></div><label class="pw-learning-label">Exam or target from calendar<select data-lp-pin><option value="">No deadline selected</option>'+pinOptions.map((x,i)=>'<option value="'+i+'"'+(i===sel?' selected':'')+'>'+esc(dayLabel(x.date)+' · '+x.text)+'</option>').join('')+'</select></label>'+(calc.selected?'<p class="pw-muted">'+calc.days+' day'+(calc.days===1?'':'s')+' including today · '+calc.needed+' topic'+(calc.needed===1?'':'s')+' per day to complete the syllabus.'+(calc.needed>50?' More than 50 per day is not realistic; today is capped at 50.':'')+'</p>':'<label class="pw-learning-label">Daily topic target<input data-lp-count type="number" min="1" max="50" value="'+p.daily+'"></label><p class="pw-muted">Choose a calendar pin to calculate your daily target automatically. No exam date is assumed.</p>')+
      (selectedTasks.length?'<ul class="pw-learning-targets">'+selectedTasks.map((t,i)=>'<li><label><input type="checkbox" data-lp-done="'+i+'"'+(p.completed.includes(t.id)?' checked':'')+'><span><strong>'+esc(t.topic)+'</strong><small>'+esc(t.paper+' · Unit '+(t.unit+1))+'</small></span></label><button type="button" class="pw-button" data-lp-open="'+i+'" aria-label="Open notes for '+esc(t.topic)+'">Read</button></li>').join('')+'</ul>':'<p class="pw-muted">'+(items.length?'All planned syllabus topics completed. Use smart revision next.':'No syllabus topics are mapped for this semester yet.')+'</p>')+
      '<button type="button" class="pw-button" data-lp-refresh>Refresh today’s targets</button><p class="pw-learning-status" role="status">'+esc(message)+'</p>';
      const change=(msg,rebuild=false)=>{if(rebuild)p.today=null;if(!save(data)){host.querySelector('.pw-learning-status').textContent='Could not save on this device.';return;}paint(msg,rebuild);};
      host.querySelector('[data-lp-pin]').onchange=e=>{const val=e.target.value;p.pin=val===''?null:pinOptions[Number(val)]||null;change('Daily targets updated.',true);};
      host.querySelector('[data-lp-count]')?.addEventListener('change',e=>{const n=Number(e.target.value);if(!Number.isInteger(n)||n<1||n>50){e.target.value=p.daily;return;}p.daily=n;change('Daily target updated.',true);});
      host.querySelectorAll('[data-lp-done]').forEach(b=>b.onchange=()=>{const task=selectedTasks[Number(b.dataset.lpDone)];p.completed=p.completed.filter(x=>x!==task.id);if(b.checked)p.completed.push(task.id);change(b.checked?'Topic completed.':'Topic marked for study again.');host.querySelector('[data-lp-done="'+b.dataset.lpDone+'"]')?.focus();});
      host.querySelectorAll('[data-lp-open]').forEach(b=>b.onclick=()=>open(selectedTasks[Number(b.dataset.lpOpen)]));
      host.querySelector('[data-lp-refresh]').onclick=()=>change('Today’s unfinished targets refreshed.',true);
    };paint();

  }
  const api={KEY,localDay,validDay,plusDays,validate,load,save,newCard,schedule,dueCards,planTopics,targets,glossaryCards,mountPlanner,mountRevision,sourceButton};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.PWStudyLearning=api;
})(typeof window!=='undefined'?window:globalThis);
