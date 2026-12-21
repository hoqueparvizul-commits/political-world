/* Political World Study Desk: native, same-origin MP4, no third-party player. */
(() => {
  'use strict';
  const reel = './study-desk-reel-v72.mp4';
  const poster = './study-desk-poster.webp';
  const previewReel = './study-desk-preview-v74.mp4';
  const previewPoster = './study-desk-frame-v74.webp';
  const titles = ['United Nations','BRICS','Plato & Aristotle','B. R. Ambedkar','Hannah Arendt','Nazism & fascism','Nationalism'];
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
  .pw-reel-dialog button[aria-current]{border-color:#84ddf8;background:#23475c}
  .pw-reel-top,.pw-reel-chapters{display:flex;gap:.48rem;align-items:center;flex-wrap:wrap}
  .pw-reel-top{justify-content:space-between}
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
      '<video controls playsinline preload="metadata" poster="'+poster+'" aria-label="Political science animated film"></video>'+
      '<div class="pw-reel-chapters" role="group" aria-label="Chapters"></div><small>Original educational illustrations, not archival footage. The film is silent.</small>'+
      '<a href="'+reel+'">Open MP4 directly</a><p data-error hidden role="status">The video couldn’t load. Try opening the MP4 directly.</p>';
    const vid=dialog.querySelector('video');
    const chips=dialog.querySelector('.pw-reel-chapters');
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
      vid.pause();vid.removeAttribute('src');vid.load();dialog.remove();player=null;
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
