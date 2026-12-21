/* Political World Study Desk: native MP4 plus an opt-in Crash Course playlist. */
(() => {
  'use strict';
  const reel = './study-desk-reel-v72.mp4';
  const poster = './study-desk-poster.webp';
  const previewReel = './study-desk-preview-v74.mp4';
  const previewPoster = './study-desk-frame-v74.webp';
  const titles = ['United Nations','BRICS','Plato & Aristotle','B. R. Ambedkar','Hannah Arendt','Nazism & fascism','Nationalism'];
  const baseEpisodes=[{"source":"https://thecrashcourse.com/courses/where-did-democracy-come-from-and-does-it-still-work/","id":"qz2-X1LrOPg","duration":724,"title":"Democracy","group":"Political Theory","publisher":"Crash Course","semesters":[1,4,7]},{"source":"https://thecrashcourse.com/courses/what-does-liberalism-mean/","id":"crBi4dPUFQc","duration":744,"title":"Liberalism","group":"Political Theory","publisher":"Crash Course","semesters":[1,4,8]},{"source":"https://thecrashcourse.com/courses/identity-politics-the-good-the-bad-and-the-hotly-contested/","id":"PeoEfYtz1Ws","duration":699,"title":"Identity politics","group":"Political Theory","publisher":"Crash Course","semesters":[4,7]},{"source":"https://thecrashcourse.com/courses/what-does-machiavellian-mean-crash-course-political-theory-5/","id":"cX7mAZJRrpE","duration":781,"title":"Machiavelli","group":"Political Theory","publisher":"Crash Course","semesters":[1,4,8]},{"source":"https://thecrashcourse.com/courses/who-was-karl-marx-and-why-is-everyone-still-talking-about-him-crash-course-political-theory-6/","id":"3imIf8NAcWQ","duration":798,"title":"Karl Marx","group":"Political Theory","publisher":"Crash Course","semesters":[1,4,8]},{"source":"https://thecrashcourse.com/courses/what-does-feminism-stand-for-crash-course-political-theory-8/","id":"1mVuM6OeT7w","duration":721,"title":"Feminism","group":"Political Theory","publisher":"Crash Course","semesters":[4,6,7,8]},{"group":"Political Theory","title":"Political recognition","source":"https://thecrashcourse.com/courses/the-power-of-political-recognition-crash-course-political-theory-13/","id":"A0z7Vs1tnZs","duration":849,"publisher":"Crash Course","semesters":[4,7]},{"group":"Political Theory","title":"Political cosmopolitanism","source":"https://thecrashcourse.com/courses/political-cosmopolitanism-crash-course-political-theory-9/","id":"z_qBal5qwAY","duration":782,"publisher":"Crash Course","semesters":[4,7]},{"group":"Political Theory","title":"Anarchism","source":"https://thecrashcourse.com/courses/a-world-without-governments-anarchism-explained-crash-course-political-theory-7/","id":"P-Ibq-9wulQ","duration":701,"publisher":"Crash Course","semesters":[1,4,7]},{"group":"Indian Political Thought","title":"Asian responses to imperialism: Tagore and others","source":"https://thecrashcourse.com/courses/asian-responses-to-imperialism-crash-course-world-history-213/","id":"nxmWfbXS4Pw","duration":775,"publisher":"Crash Course","semesters":[5,7,8]},{"group":"Indian Political Thought","title":"Gandhi and nonviolent movements","source":"https://thecrashcourse.com/courses/nonviolence-and-peace-movements-crash-course-world-history-228/","id":"eP-mv5IjFzY","duration":768,"publisher":"Crash Course","semesters":[5,7,8]},{"group":"Comparative Politics","title":"Federalism: the U.S. case","source":"https://thecrashcourse.com/courses/federalism-crash-course-government-and-politics-4/","id":"J0gosGXSgsI","duration":554,"publisher":"Crash Course","semesters":[5,6,8]},{"group":"Comparative Politics","title":"Separation of powers: the U.S. case","source":"https://thecrashcourse.com/courses/separation-of-powers-and-checks-and-balances-crash-course-government-and-politics-3/","id":"0bf3CwYCxXw","duration":511,"publisher":"Crash Course","semesters":[5,6]},{"group":"Comparative Politics","title":"Judicial review: the U.S. case","source":"https://thecrashcourse.com/courses/judicial-review-crash-course-government-and-politics-21/","id":"mWYFwl93uCM","duration":480,"publisher":"Crash Course","semesters":[5,6]},{"group":"Comparative Politics","title":"Political parties: the U.S. case","source":"https://thecrashcourse.com/courses/political-parties-crash-course-government-and-politics-40/","id":"VEmOUHxessE","duration":563,"publisher":"Crash Course","semesters":[5,6]},{"group":"Public Administration","title":"Bureaucracy and government agencies","source":"https://thecrashcourse.com/courses/bureaucracy-basics-crash-course-government-and-politics-15/","id":"I8EQAnKntLs","duration":418,"publisher":"Crash Course","semesters":[3,4,7]},{"group":"Public Administration","title":"Accountability and oversight","source":"https://thecrashcourse.com/courses/controlling-bureaucracies-crash-course-government-and-politics-17/","id":"12MCVhfo4j4","duration":445,"publisher":"Crash Course","semesters":[3,4,7]},{"group":"Public Administration","title":"Social policy: the U.S. case","source":"https://thecrashcourse.com/courses/social-policy-crash-course-government-and-politics-49/","id":"mlxLX8Fto_A","duration":533,"publisher":"Crash Course","semesters":[3,4,7]},{"group":"International Relations","title":"What is the United Nations?","source":"https://www.youtube.com/watch?v=o8etWR7X-RQ","id":"o8etWR7X-RQ","duration":78,"publisher":"United Nations","semesters":[3,5,6,7,8]},{"group":"International Relations","title":"The UN General Assembly explained","source":"https://www.youtube.com/watch?v=d-3LOphey1g","id":"d-3LOphey1g","duration":60,"publisher":"United Nations","semesters":[3,5,6,7,8]},{"group":"International Relations","title":"The Cold War","source":"https://thecrashcourse.com/courses/usa-vs-ussr-fight-the-cold-war-crash-course-world-history-39/","id":"y9HjvHZfCUI","duration":736,"publisher":"Crash Course","semesters":[3,5,6,7,8]},{"group":"Political History & Economy","title":"Decolonization and nationalism","source":"https://thecrashcourse.com/courses/decolonization-and-nationalism-triumphant-crash-course-world-history-40/","id":"T_sGTspaF4Y","duration":768,"publisher":"Crash Course","semesters":[5,7]},{"group":"Political History & Economy","title":"Colonialism","source":"https://thecrashcourse.com/courses/colonialism-crash-course-geography-39/","id":"RzHbL0ByeLY","duration":739,"publisher":"Crash Course","semesters":[5,7]},{"group":"Political History & Economy","title":"Capitalism, communism and political economies","source":"https://thecrashcourse.com/courses/capitalism-communism-political-economies-crash-course-geography-38/","id":"X2ZIDALAkXo","duration":729,"publisher":"Crash Course","semesters":[5,7]},{"group":"Research Methods","title":"Research design and data collection","source":"https://thecrashcourse.com/courses/sociology-research-methods-crash-course-sociology-4/","id":"QwhK-iEyXYA","duration":611,"publisher":"Crash Course","semesters":[7,8]},{"group":"Research Methods","title":"Surveys, sampling and bias","source":"https://thecrashcourse.com/courses/sampling-methods-and-bias-with-surveys-crash-course-statistics-10/","id":"Rf-fIpB4D50","duration":705,"publisher":"Crash Course","semesters":[7,8]},{"group":"Research Methods","title":"Correlation and causation","source":"https://thecrashcourse.com/courses/correlation-doesnt-equal-causation-crash-course-statistics-8/","id":"GtV-VYdNt_g","duration":737,"publisher":"Crash Course","semesters":[7,8]},{"group":"Research Methods","title":"Controlled experiments","source":"https://thecrashcourse.com/courses/controlled-experiments-crash-course-statistics-9/","id":"kkBDa-ICvyY","duration":746,"publisher":"Crash Course","semesters":[7,8]},{"group":"Indian Politics","title":"Core features of the Indian Constitution","id":"2K9GsKHczZs","source":"https://www.youtube.com/watch?v=2K9GsKHczZs","publisher":"Sansad TV","duration":null,"semesters":[2,3,7]},{"group":"Indian Politics","title":"Fundamental rights in India","id":"7oJr6esvNh4","source":"https://www.youtube.com/watch?v=7oJr6esvNh4","publisher":"Sansad TV","duration":null,"semesters":[2,3,7]},{"group":"Indian Politics","title":"Election Commission: role and responsibilities","id":"MXPJdjyyl6k","source":"https://www.youtube.com/watch?v=MXPJdjyyl6k","publisher":"Sansad TV","duration":null,"semesters":[2,4]},{"group":"Indian Politics","title":"Panchayati Raj and elected leadership (dramatization)","id":"aNcYFjB40qQ","source":"https://www.youtube.com/watch?v=aNcYFjB40qQ","publisher":"Ministry of Panchayati Raj","duration":null,"semesters":[1,5]},{"group":"Indian Political Thought","title":"B. R. Ambedkar and nation-building","id":"ullrdRP0JMI","source":"https://www.youtube.com/watch?v=ullrdRP0JMI","publisher":"Sansad TV","duration":null,"semesters":[5,7,8]},{"group":"International Relations","title":"India’s statement at the 2025 BRICS summit","id":"DUpNzdOtPsM","source":"https://www.youtube.com/watch?v=DUpNzdOtPsM","publisher":"Ministry of External Affairs","duration":null,"semesters":[6,7]}];
  let catalogPromise;
  const loadCatalog=()=>catalogPromise||(catalogPromise=fetch('./video-catalog-v78.json').then(r=>{if(!r.ok)throw Error('catalog unavailable');return r.json();}).catch(err=>{catalogPromise=null;throw err;}));
  const tones=['#082432','#102c27','#30241e','#27243c','#172937','#312525','#242d42'];
  const css = document.createElement('style');
  css.textContent = `
  .pw-desk-illustration:has(.pw-desk-reel-preview){display:block;background:radial-gradient(ellipse at 80% 50%,var(--pw-reel-tone,#082432),#101724 77%)}
  .pw-desk-reel-preview{position:absolute;top:0;right:2%;width:61%;height:100%;display:block;object-fit:contain;object-position:center;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
  .pw-reel-topic{position:absolute;left:clamp(.75rem,2.3vw,1.3rem);top:45%;max-width:41%;z-index:2;color:#f8eee0;font:500 clamp(1.05rem,3.3vw,2.45rem)/1.05 Georgia,serif;text-wrap:balance;text-shadow:0 1px 6px #0a1020;pointer-events:none}
  .pw-desk-watch{position:absolute;inset:0;z-index:3;width:100%;height:100%;border:0;border-radius:inherit;padding:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .pw-desk-watch:focus-visible{outline:3px solid #83dcfb;outline-offset:-4px}
  .pw-reel-dialog button:focus-visible{outline:3px solid #83dcfb;outline-offset:3px}
  .pw-reel-dialog{width:min(92vw,900px);max-width:92vw;max-height:90vh;border:1px solid #416176;border-radius:20px;background:#101724;color:#f4f7fa;padding:clamp(.85rem,3vw,1.5rem);box-shadow:0 24px 90px #000a}
  .pw-reel-dialog::backdrop{background:#030b15d9}
  .pw-reel-dialog h2{font-size:clamp(1.1rem,4vw,1.55rem);margin:0;font-weight:750}
  .pw-reel-dialog video{width:100%;display:block;margin:.7rem 0;border-radius:10px;aspect-ratio:25/9;background:#050910}
  .pw-reel-dialog button,.pw-reel-dialog a{border-radius:9px;color:#eaf6ff;border:1px solid #4d6075;padding:.5rem .7rem;min-height:44px}
  .pw-reel-dialog button[aria-current],.pw-reel-dialog button[aria-pressed=true]{border-color:#84ddf8;background:#23475c}
  .pw-reel-top,.pw-reel-chapters{display:flex;gap:.48rem;align-items:center;flex-wrap:wrap}
  .pw-reel-top{justify-content:space-between}
  .pw-reel-dialog [hidden]{display:none!important}
  .pw-reel-modes{display:flex;flex-wrap:wrap;gap:.48rem;margin:.72rem 0}
  .pw-reel-dialog[data-watching]>.pw-reel-top,.pw-reel-dialog[data-watching]>.pw-reel-modes{display:none}
  .pw-reel-dialog[data-watching] [data-lesson-panel]>:not([data-episode-back]):not(.pw-episode-screen):not(.pw-episode-links){display:none}
  .pw-reel-dialog [data-episode-back]{margin-bottom:.65rem;cursor:pointer}
  .pw-episode-screen iframe{display:block;width:100%;height:auto;aspect-ratio:16/9;min-height:200px;border:0;border-radius:10px;background:#050910}
  .pw-episode-screen:empty{display:none}
  .pw-browse-modes,.pw-catalog-pagination{display:flex;flex-wrap:wrap;gap:.45rem;margin:.7rem 0;align-items:center}
  .pw-catalog-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:.55rem}
  .pw-catalog-controls label{display:grid;gap:.28rem;min-width:0;color:#d6e0eb;font-size:.87rem}
  .pw-catalog-controls input,.pw-catalog-controls select{width:100%;min-width:0;border:1px solid #4d6075;border-radius:9px;background:#162333;color:#fff;padding:.5rem .66rem;min-height:44px;font-size:16px}
  .pw-catalog-pagination button:disabled{opacity:.45}
  .pw-sem-video-row{display:inline-flex;align-items:center;gap:.42rem;position:absolute;inset-inline-end:0;top:0;min-height:44px;font-size:.84rem;white-space:nowrap}
  .pw-sem-index-video{position:relative;margin-top:.67rem;border-top:1px solid var(--pw-stroke)}
  .pw-sem-index-video .pw-desk-full-index{margin-top:0;border-top:0}
  .pw-sem-index-video .pw-desk-full-index summary{padding-inline-end:10.5rem;display:list-item;min-height:44px}
  .pw-reel-dialog[data-scope=semester] .pw-catalog-controls{grid-template-columns:1fr}
  @media(max-width:345px){.pw-sem-video-row{position:static;float:right}.pw-sem-index-video .pw-desk-full-index{clear:both}.pw-sem-index-video .pw-desk-full-index summary{padding-inline-end:0}}
  @media(max-width:550px){.pw-catalog-controls{grid-template-columns:1fr}}
  .pw-episode-count{margin:.55rem 0;color:#c8d7e4;font-size:.9rem}
  .pw-episode-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.48rem;margin:.72rem 0}
  .pw-episode-list button{text-align:left;background:#162333;cursor:pointer}
  .pw-episode-list span{display:block;color:#b8c6d6;font-size:.8rem}
  .pw-episode-links{display:flex;flex-wrap:wrap;gap:.48rem}
  .pw-reel-dialog small{display:block;margin:.75rem 0;color:#b8c6d6}
  .pw-reel-dialog a{display:inline-flex;align-items:center}
  @media(max-width:620px){.pw-desk-reel-preview{right:0;width:62%;object-position:center 72%}.pw-reel-topic{top:51%}}
  `;
  document.head.append(css);
  let player;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mounted = new WeakSet();
  function openPlayer(trigger,startInLibrary=false,lockedSemester=0) {
    if (player?.open) return;
    document.querySelectorAll('.pw-desk-reel-preview').forEach(v=>v.pause());
    const dialog = document.createElement('dialog');
    player=dialog;
    dialog.className='pw-reel-dialog';
    dialog.setAttribute('aria-labelledby','pw-reel-title');
    dialog.innerHTML='<div class="pw-reel-top"><h2 id="pw-reel-title">Political World in Motion</h2><button type="button" data-close aria-label="Close video">Close</button></div>'+
      '<div class="pw-reel-modes" role="group" aria-label="Video collection"><button type="button" data-reel-mode aria-pressed="true">Study Desk film</button><button type="button" data-lesson-mode aria-pressed="false">Video Library</button></div>'+
      '<section data-reel-panel aria-label="Study Desk film"><video controls playsinline preload="metadata" poster="'+poster+'" aria-label="Political science animated film"></video>'+
      '<div class="pw-reel-chapters" role="group" aria-label="Chapters"></div><small>Original educational illustrations, not archival footage. The film is silent.</small>'+
      '<a href="'+reel+'">Open MP4 directly</a><p data-error hidden role="status">The video couldn’t load. Try opening the MP4 directly.</p></section>'+
      '<section data-lesson-panel aria-label="Political Science Video Library" hidden><small>Animated explainers, documentaries and lectures. Choose a video to stream it.</small><div class="pw-browse-modes" role="group" aria-label="Browse videos"><button type="button" data-topic-browse aria-pressed="true">By topic</button><button type="button" data-sem-browse aria-pressed="false">By GU semester</button></div><div class="pw-catalog-controls"><label><span data-filter-label>Topic</span><select aria-label="Topic"></select></label><label>Search videos<input type="search" placeholder="e.g., federalism or sampling"></label></div><small data-sem-note hidden>Supplementary videos matched to themes in the GU syllabus. Not an official playlist or full paper-by-paper coverage.</small><p class="pw-episode-count" role="status"></p><button type="button" data-episode-back hidden>← Back to videos</button><div class="pw-episode-screen"></div><div class="pw-episode-links" hidden></div><div class="pw-episode-list"></div><div class="pw-catalog-pagination"><button type="button" data-prev>Previous</button><span data-page></span><button type="button" data-next>Next</button></div></section>';
    if(lockedSemester){
      dialog.dataset.scope='semester';
      dialog.querySelector('#pw-reel-title').textContent='Semester '+lockedSemester+' videos';
      dialog.querySelector('.pw-reel-modes').hidden=true;
      dialog.querySelector('.pw-browse-modes').hidden=true;
      dialog.querySelector('.pw-catalog-controls label').hidden=true;
      dialog.querySelector('[data-sem-note]').hidden=false;
      dialog.querySelector('input[type=search]').placeholder='Search this semester’s videos';
    }
    let episodes=baseEpisodes, expanded=false, requested=false;
    const vid=dialog.querySelector('video');
    const chips=dialog.querySelector('.pw-reel-chapters');
    const modes=dialog.querySelector('.pw-reel-modes');
    const lessonMode=modes.querySelector('[data-lesson-mode]');
    const reelMode=modes.querySelector('[data-reel-mode]');
    const lessonPanel=dialog.querySelector('[data-lesson-panel]');
    const reelPanel=dialog.querySelector('[data-reel-panel]');
    const screen=dialog.querySelector('.pw-episode-screen');
    const list=dialog.querySelector('.pw-episode-list');
    const links=dialog.querySelector('.pw-episode-links');
    const episodeBack=dialog.querySelector('[data-episode-back]');
    let returnScroll=0, returnButton=null;
    const previous=()=>{
      dialog.removeAttribute('data-watching');
      episodeBack.hidden=true;
      screen.replaceChildren();links.replaceChildren();links.hidden=true;
      for (const button of list.children)button.removeAttribute('aria-current');
    };
    function returnToVideos(){
      const focusTarget=returnButton;
      previous();
      dialog.scrollTop=returnScroll;
      if(focusTarget?.isConnected)focusTarget.focus({preventScroll:true});
    }
    episodeBack.onclick=returnToVideos;
    dialog.addEventListener('cancel',e=>{
      if(dialog.hasAttribute('data-watching')){e.preventDefault();returnToVideos();}
    });
    function showLessons(show){
      reelPanel.hidden=show;lessonPanel.hidden=!show;
      lessonMode.setAttribute('aria-pressed',String(show));
      reelMode.setAttribute('aria-pressed',String(!show));
      if(show){
        vid.pause();
        if(!expanded&&!requested){
          requested=true;
          count.textContent='Loading the expanded catalogue…';
          loadCatalog().then(extra=>{episodes=baseEpisodes.concat(extra);expanded=true;requested=false;if(dialog.isConnected){rebuildOptions();display(false);}}).catch(()=>{requested=false;if(dialog.isConnected)count.textContent='Showing the core collection. Reopen the library to retry the expanded catalogue.';});
        }
      }else{previous();if(!vid.hasAttribute('src'))vid.src=reel;vid.play().catch(()=>{});}
    }
    function playLesson(i){
      const ep=episodes[i];
      previous();
      returnScroll=dialog.scrollTop;
      returnButton=list.querySelector('[data-video-index="'+i+'"]');
      dialog.setAttribute('data-watching','');
      episodeBack.hidden=false;
      const f=document.createElement('iframe');
      f.title=ep.publisher+': '+ep.title;
      f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen=true;
      f.referrerPolicy='strict-origin-when-cross-origin';
      const url=new URL('https://www.youtube-nocookie.com/embed/'+ep.id);
      url.searchParams.set('autoplay','1');
      url.searchParams.set('playsinline','1');
      url.searchParams.set('rel','0');
      f.src=url.href;screen.append(f);
      list.querySelector('[data-video-index="'+i+'"]')?.setAttribute('aria-current','true');
      const open=(label,href)=>{
        const a=document.createElement('a');a.textContent=label;
        a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;
      };
      links.append(open('Official episode page',ep.source),open('Open on YouTube','https://www.youtube.com/watch?v='+ep.id));
      links.hidden=false;
      dialog.scrollTop=0;
      episodeBack.focus({preventScroll:true});
    }
    const count=dialog.querySelector('.pw-episode-count');
    const filter=dialog.querySelector('.pw-catalog-controls select');
    const search=dialog.querySelector('.pw-catalog-controls input');
    const topicMode=dialog.querySelector('[data-topic-browse]');
    const semMode=dialog.querySelector('[data-sem-browse]');
    const previousPage=dialog.querySelector('[data-prev]');
    const nextPage=dialog.querySelector('[data-next]');
    const pagination=dialog.querySelector('.pw-catalog-pagination');
    let browse=lockedSemester?'sem':'topic',page=0;
    const perPage=12;
    function rebuildOptions(){
      const prior=filter.value;
      filter.replaceChildren();
      const add=(key,label)=>{const o=document.createElement('option');o.value=key;o.textContent=label;filter.append(o);};
      if(browse==='sem'){
        const labels=['Theory & Panchayati Raj','Indian government, rights & elections','Public administration, Constitution & IR','Political theory, Indian politics & public policy','Indian thought, comparative politics, UN & environment','Feminism, rights, comparative politics & foreign policy','Contemporary theory, institutions & research','Political thought, IR, federalism & methods'];
        labels.forEach((label,i)=>add(String(i+1),'Semester '+(i+1)+' · '+label));
      }else{
        add('','All topics');
        [...new Set(episodes.map(e=>e.group))].sort().forEach(g=>add(g,g));
      }
      if([...filter.options].some(o=>o.value===prior))filter.value=prior;
      filter.setAttribute('aria-label',browse==='sem'?'GU semester':'Topic');
    }
    function display(clear=true){
      if(clear)previous();
      list.replaceChildren();
      const words=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const matches=episodes.map((ep,i)=>({ep,i})).filter(({ep})=>{
        const ok=browse==='sem'?ep.semesters.includes(lockedSemester||Number(filter.value)):(!filter.value||ep.group===filter.value);
        return ok&&words.every(w=>(ep.title+' '+ep.group+' '+ep.publisher).toLowerCase().includes(w));
      });
      const pages=Math.max(1,Math.ceil(matches.length/perPage));page=Math.max(0,Math.min(page,pages-1));
      matches.slice(page*perPage,(page+1)*perPage).forEach(({ep,i})=>{
        const b=document.createElement('button'), meta=document.createElement('span');
        b.type='button';b.dataset.videoIndex=String(i);b.textContent=ep.title;
        const time=ep.duration ? ' · '+Math.floor(ep.duration/60)+':'+String(ep.duration%60).padStart(2,'0') : '';
        meta.textContent=ep.group+' · '+ep.publisher+time;
        b.append(meta);b.onclick=()=>playLesson(i);list.append(b);
      });
      pagination.hidden=pages===1;
      previousPage.disabled=page===0;nextPage.disabled=page>=pages-1;
      dialog.querySelector('[data-page]').textContent='Page '+(page+1)+' of '+pages;
      count.textContent=matches.length ? matches.length+' '+(matches.length===1?'video':'videos') : 'No matching videos. Try another search or filter.';
    }
    function setBrowse(which){
      browse=which;page=0;search.value='';
      topicMode.setAttribute('aria-pressed',String(which==='topic'));
      semMode.setAttribute('aria-pressed',String(which==='sem'));
      dialog.querySelector('[data-filter-label]').textContent=which==='sem'?'GU semester':'Topic';
      dialog.querySelector('[data-sem-note]').hidden=which!=='sem';
      rebuildOptions();display();
    }
    topicMode.onclick=()=>setBrowse('topic');semMode.onclick=()=>setBrowse('sem');
    filter.onchange=()=>{page=0;display();};
    search.oninput=()=>{page=0;display();};
    previousPage.onclick=()=>{page--;display();};nextPage.onclick=()=>{page++;display();};
    rebuildOptions();display();
    reelMode.onclick=()=>showLessons(false);
    lessonMode.onclick=()=>showLessons(true);
    const jump=(at)=>{
      if(vid.readyState>=1) vid.currentTime=at;
      else vid.addEventListener('loadedmetadata',()=>{vid.currentTime=at;},{once:true});
      vid.play().catch(()=>{});
    };
    titles.forEach((title,i)=>{
      const b=document.createElement('button');
      b.type='button';b.textContent=title;b.onclick=()=>jump(i*12);chips.append(b);
    });
    vid.addEventListener('timeupdate',()=>{
      const chapter=Math.min(titles.length-1,Math.floor(vid.currentTime/12));
      Array.from(chips.children).forEach((b,i)=>i===chapter?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
    });
    vid.addEventListener('error',()=>{dialog.querySelector('[data-error]').hidden=false;});
    dialog.querySelector('[data-close]').onclick=()=>dialog.close();
    dialog.addEventListener('close',()=>{
      previous();vid.pause();vid.removeAttribute('src');vid.load();dialog.remove();player=null;
      if(trigger.isConnected) trigger.focus({preventScroll:true});
      document.querySelectorAll('.pw-desk-reel-preview').forEach(v=>sync(v));
    },{once:true});
    document.body.append(dialog);dialog.showModal();
    if(startInLibrary)showLessons(true);
    else{vid.src=reel;vid.play().catch(()=>{});}
  }
  window.PWOpenStudyVideoLibrary=trigger=>openPlayer(trigger,true);
  window.PWStudyDeskIllustration=()=>'<video class="pw-desk-reel-preview" poster="'+previewPoster+'" preload="none" muted loop playsinline aria-hidden="true"></video><span class="pw-reel-topic" aria-hidden="true">United Nations</span><button class="pw-desk-watch" type="button" aria-label="Play Study Desk film"></button>';
  function sync(v){
    if(!v.isConnected)return;
    const f=v.closest('figure'), b=v.getBoundingClientRect();
    const allowed=!motion.matches && !navigator.connection?.saveData && !document.hidden && !player?.open && f?.dataset.motion==='on' && b.bottom>0 && b.top<innerHeight;
    if(!allowed){v.pause();return;}
    if(!v.hasAttribute('src')){v.muted=true;v.src=previewReel;}
    if(v.paused)v.play().catch(()=>{});
  }
  const observer=new IntersectionObserver(items=>items.forEach(({target})=>sync(target)));
  function mount(){
    const index=document.querySelector('.pw-home .pw-desk-full-index');
    const selected=document.querySelector('.pw-home [data-select-sem][aria-pressed=true]');
    const semester=Number(selected?.dataset.selectSem);
    const isGU=/Gauhati University/i.test(document.getElementById('railUnivName')?.textContent||'');
    if(index&&isGU&&semester>=1&&semester<=8){
      let wrap=index.closest('.pw-sem-index-video');
      if(!wrap){
        wrap=document.createElement('div');wrap.className='pw-sem-index-video';
        const btn=document.createElement('button');btn.type='button';btn.className='pw-button pw-sem-video-row';
        index.before(wrap);wrap.append(btn,index);
      }
      const btn=wrap.querySelector('.pw-sem-video-row');
      const title='Semester '+semester+' videos';
      if(btn.getAttribute('aria-label')!==title){
        btn.textContent='▶ '+title;btn.setAttribute('aria-label',title);
      }
      btn.onclick=()=>openPlayer(btn,true,semester);
    }
    document.querySelectorAll('.pw-desk-illustration').forEach(f=>{
      if(!f.querySelector('.pw-desk-reel-preview')&&!f.querySelector('svg'))f.insertAdjacentHTML('afterbegin',window.PWStudyDeskIllustration());
      const v=f.querySelector('.pw-desk-reel-preview'), b=f.querySelector('.pw-desk-watch');
      if(!v||mounted.has(v))return;
      mounted.add(v);
      f.setAttribute('aria-label','Political science film preview');
      const caption=f.querySelector('figcaption');
      if(caption)caption.textContent='An illustrated film about institutions, thinkers, and political ideas. Activate the banner to play it with chapter controls.';
      b.onclick=()=>openPlayer(b);
      const label=f.querySelector('.pw-reel-topic');
      let scene=0;
      v.addEventListener('timeupdate',()=>{
        const next=Math.min(titles.length-1,Math.floor(v.currentTime/12));
        if(next===scene)return;
        scene=next;
        if(label)label.textContent=titles[scene];
        f.style.setProperty('--pw-reel-tone',tones[scene]);
      });
      setTimeout(()=>{if(v.isConnected)observer.observe(v);},1500);
    });
  }
  const dom=new MutationObserver(changes=>{
    for(const c of changes) for(const n of c.removedNodes)if(n.nodeType===1){
      if(n.matches('.pw-desk-reel-preview'))observer.unobserve(n);
      n.querySelectorAll('.pw-desk-reel-preview').forEach(v=>observer.unobserve(v));
    }
    if(changes.some(c=>(c.type==='attributes'&&c.target.matches('[data-select-sem]'))||Array.from(c.addedNodes).some(n=>n.nodeType===1)))mount();
  });
  function resync(){document.querySelectorAll('.pw-desk-reel-preview').forEach(sync);}
  document.addEventListener('visibilitychange',resync);
  motion.addEventListener('change',resync);
  dom.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']});
  mount();
})();
