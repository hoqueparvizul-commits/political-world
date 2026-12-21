/* Political World Study Desk: native MP4 plus an opt-in Crash Course playlist. */
(() => {
  'use strict';
  const reel = './study-desk-reel-v72.mp4';
  const poster = './study-desk-poster.webp';
  const previewReel = './study-desk-preview-v74.mp4';
  const previewPoster = './study-desk-frame-v74.webp';
  const titles = ['United Nations','BRICS','Plato & Aristotle','B. R. Ambedkar','Hannah Arendt','Nazism & fascism','Nationalism'];
  const episodes=[{"source":"https://thecrashcourse.com/courses/where-did-democracy-come-from-and-does-it-still-work/","id":"qz2-X1LrOPg","duration":724,"title":"Democracy"},{"source":"https://thecrashcourse.com/courses/what-does-liberalism-mean/","id":"crBi4dPUFQc","duration":744,"title":"Liberalism"},{"source":"https://thecrashcourse.com/courses/identity-politics-the-good-the-bad-and-the-hotly-contested/","id":"PeoEfYtz1Ws","duration":699,"title":"Identity politics"},{"source":"https://thecrashcourse.com/courses/what-does-machiavellian-mean-crash-course-political-theory-5/","id":"cX7mAZJRrpE","duration":781,"title":"Machiavelli"},{"source":"https://thecrashcourse.com/courses/who-was-karl-marx-and-why-is-everyone-still-talking-about-him-crash-course-political-theory-6/","id":"3imIf8NAcWQ","duration":798,"title":"Karl Marx"},{"source":"https://thecrashcourse.com/courses/what-does-feminism-stand-for-crash-course-political-theory-8/","id":"1mVuM6OeT7w","duration":721,"title":"Feminism"}];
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
  .pw-episode-screen iframe{display:block;width:100%;height:auto;aspect-ratio:16/9;min-height:200px;border:0;border-radius:10px;background:#050910}
  .pw-episode-screen:empty{display:none}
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
  function openPlayer(trigger) {
    if (player?.open) return;
    document.querySelectorAll('.pw-desk-reel-preview').forEach(v=>v.pause());
    const dialog = document.createElement('dialog');
    player=dialog;
    dialog.className='pw-reel-dialog';
    dialog.setAttribute('aria-labelledby','pw-reel-title');
    dialog.innerHTML='<div class="pw-reel-top"><h2 id="pw-reel-title">Political World in Motion</h2><button type="button" data-close aria-label="Close video">Close</button></div>'+
      '<div class="pw-reel-modes" role="group" aria-label="Video collection"><button type="button" data-reel-mode aria-pressed="true">Study Desk film</button><button type="button" data-lesson-mode aria-pressed="false">Animated lessons · 74 min</button></div>'+
      '<section data-reel-panel aria-label="Study Desk film"><video controls playsinline preload="metadata" poster="'+poster+'" aria-label="Political science animated film"></video>'+
      '<div class="pw-reel-chapters" role="group" aria-label="Chapters"></div><small>Original educational illustrations, not archival footage. The film is silent.</small>'+
      '<a href="'+reel+'">Open MP4 directly</a><p data-error hidden role="status">The video couldn’t load. Try opening the MP4 directly.</p></section>'+
      '<section data-lesson-panel aria-label="Animated political theory lessons" hidden><small>Six illustrated lessons from Crash Course Political Theory. Choose an episode. YouTube loads only after you select one.</small><div class="pw-episode-screen"></div><div class="pw-episode-list"></div><div class="pw-episode-links" hidden></div></section>';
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
    const previous=()=>{
      screen.replaceChildren();links.replaceChildren();links.hidden=true;
      for (const button of list.children)button.removeAttribute('aria-current');
    };
    function showLessons(show){
      reelPanel.hidden=show;lessonPanel.hidden=!show;
      lessonMode.setAttribute('aria-pressed',String(show));
      reelMode.setAttribute('aria-pressed',String(!show));
      if(show)vid.pause();else{previous();vid.play().catch(()=>{});}
    }
    function playLesson(i){
      const ep=episodes[i];
      previous();
      const f=document.createElement('iframe');
      f.title='Crash Course Political Theory: '+ep.title;
      f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen=true;
      f.referrerPolicy='strict-origin-when-cross-origin';
      const url=new URL('https://www.youtube-nocookie.com/embed/'+ep.id);
      url.searchParams.set('autoplay','1');
      url.searchParams.set('playsinline','1');
      url.searchParams.set('rel','0');
      const next=episodes.slice(i+1).map(e=>e.id);
      if(next.length)url.searchParams.set('playlist',next.join(','));
      f.src=url.href;screen.append(f);
      list.children[i].setAttribute('aria-current','true');
      const open=(label,href)=>{
        const a=document.createElement('a');a.textContent=label;
        a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;
      };
      links.append(open('Official episode page',ep.source),open('Open on YouTube','https://www.youtube.com/watch?v='+ep.id));
      links.hidden=false;
    }
    episodes.forEach((ep,i)=>{
      const b=document.createElement('button'), span=document.createElement('span');
      b.type='button';b.textContent=String(i+1).padStart(2,'0')+' · '+ep.title;
      span.textContent=Math.floor(ep.duration/60)+':'+String(ep.duration%60).padStart(2,'0');
      b.append(span);b.onclick=()=>playLesson(i);list.append(b);
    });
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
    vid.src=reel;vid.play().catch(()=>{});
  }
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
    if(changes.some(c=>Array.from(c.addedNodes).some(n=>n.nodeType===1)))mount();
  });
  function resync(){document.querySelectorAll('.pw-desk-reel-preview').forEach(sync);}
  document.addEventListener('visibilitychange',resync);
  motion.addEventListener('change',resync);
  dom.observe(document.documentElement,{subtree:true,childList:true});
  mount();
})();
