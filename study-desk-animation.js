/* Political World v66: realistic illustrated assembly scene.
   Motion is transform/opacity only (60fps), layered parallax, soft shadows,
   breathing/blinking delegates, natural vote arm-raises, walking aide. */
(function () {
  'use strict';
  const css = '<style>' +
    '.pw-desk-illustration:has(.pw-single-assembly){display:block}' +
    '.pw-single-assembly{display:block;width:100%;height:100%;overflow:hidden}' +
    '#pw-desk-caption.pw-study-desk-caption{font-size:clamp(1.02rem,1.75vw,1.375rem);font-weight:745;line-height:1.2;padding-top:.62rem;padding-bottom:1.2rem}' +
    /* parallax layers drift at different rates/depths */
    '.pw-desk-illustration[data-motion=on] .pw-layer-bg{animation:pwParallaxBg 26s ease-in-out infinite alternate}' +
    '.pw-desk-illustration[data-motion=on] .pw-layer-mid{animation:pwParallaxMid 26s ease-in-out infinite alternate}' +
    '.pw-desk-illustration[data-motion=on] .pw-layer-fg{animation:pwParallaxFg 26s ease-in-out infinite alternate}' +
    '@keyframes pwParallaxBg{from{transform:translateX(-3px)}to{transform:translateX(3px)}}' +
    '@keyframes pwParallaxMid{from{transform:translateX(2px)}to{transform:translateX(-2px)}}' +
    '@keyframes pwParallaxFg{from{transform:translateX(5px)}to{transform:translateX(-5px)}}' +
    /* lamp breathing light + dust motes in the beam */
    '.pw-desk-illustration[data-motion=on] .pw-assembly-lamp{animation:pwAssemblyGlow 7s ease-in-out infinite}' +
    '@keyframes pwAssemblyGlow{0%,100%{opacity:.5}38%{opacity:.66}52%{opacity:.6}71%{opacity:.72}}' +
    '.pw-dust{opacity:0}' +
    '.pw-desk-illustration[data-motion=on] .pw-dust{animation:pwDust 11s linear infinite}' +
    '@keyframes pwDust{0%{transform:translate(0,6px);opacity:0}18%{opacity:.55}55%{opacity:.35}85%{opacity:.5}100%{transform:translate(14px,-26px);opacity:0}}' +
    /* delegates: breathing, head nod, blink, lean — staggered, organic easing */
    '.pw-debate-delegate{transform-box:fill-box;transform-origin:center 88%}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-delegate{animation:pwBreathe 4.6s ease-in-out infinite,pwDebateLean 12s cubic-bezier(.45,.05,.35,1) infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-delegate.d2{animation-delay:-1.4s,1.8s}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-delegate.d3{animation-delay:-2.7s,.9s}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-delegate.d4{animation-delay:-3.5s,2.6s}' +
    '@keyframes pwBreathe{0%,100%{scale:1 1}50%{scale:1.004 1.012}}' +
    '@keyframes pwDebateLean{0%,34%,94%,100%{transform:none}44%{transform:translateY(-2px) rotate(-1.2deg)}50%,58%{transform:translateY(-3.5px) rotate(-2.1deg)}68%{transform:translateY(-1px) rotate(.6deg)}74%,82%{transform:translateY(-1.6px) rotate(1.8deg)}88%{transform:translateY(-.4px) rotate(.5deg)}}' +
    '.pw-head{transform-box:fill-box;transform-origin:center 92%}' +
    '.pw-desk-illustration[data-motion=on] .pw-head{animation:pwNod 6.4s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-head.h2{animation-delay:-2.1s}.pw-desk-illustration[data-motion=on] .pw-head.h3{animation-delay:-4s}.pw-desk-illustration[data-motion=on] .pw-head.h4{animation-delay:-1.2s}' +
    '@keyframes pwNod{0%,100%{transform:rotate(0)}22%{transform:rotate(2.4deg) translateY(.6px)}30%{transform:rotate(1.2deg)}46%{transform:rotate(-2deg)}63%{transform:rotate(-.8deg) translateY(.4px)}80%{transform:rotate(1.6deg)}}' +
    '.pw-eye{transform-box:fill-box;transform-origin:center}' +
    '.pw-desk-illustration[data-motion=on] .pw-eye{animation:pwBlink 5.2s linear infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-eye.e2{animation-delay:-1.7s}.pw-desk-illustration[data-motion=on] .pw-eye.e3{animation-delay:-3.4s}.pw-desk-illustration[data-motion=on] .pw-eye.e4{animation-delay:-.6s}' +
    '@keyframes pwBlink{0%,91%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}97%{transform:scaleY(1)}}' +
    /* vote arm: anticipation dip, spring raise with overshoot, hold, settle */
    '.pw-vote-arm{transform-box:fill-box;transform-origin:92% 8%}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-arm{animation:pwVoteArm 12s cubic-bezier(.34,1.3,.5,1) infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-arm.a2{animation-delay:.45s}.pw-desk-illustration[data-motion=on] .pw-vote-arm.a3{animation-delay:.9s}.pw-desk-illustration[data-motion=on] .pw-vote-arm.a4{animation-delay:1.35s}' +
    '@keyframes pwVoteArm{0%,20%,92%,100%{transform:rotate(0)}24%{transform:rotate(9deg)}31%{transform:rotate(-162deg)}35%{transform:rotate(-150deg)}39%,76%{transform:rotate(-154deg)}84%{transform:rotate(-20deg)}88%{transform:rotate(4deg)}}' +
    /* speaking arm gesture */
    '.pw-assembly-arm{transform-box:fill-box;transform-origin:14% 20%}' +
    '.pw-desk-illustration[data-motion=on] .pw-assembly-arm{animation:pwAssemblyHand 6s cubic-bezier(.45,.05,.35,1) infinite}' +
    '@keyframes pwAssemblyHand{0%,62%,100%{transform:rotate(0)}16%{transform:rotate(-9deg)}26%{transform:rotate(-13deg)}34%{transform:rotate(-7deg)}44%{transform:rotate(-11deg)}}' +
    /* document slides with lift, tilt and shadow shift */
    '.pw-desk-illustration[data-motion=on] .pw-assembly-note{animation:pwAssemblyNote 9s cubic-bezier(.4,.05,.3,1) infinite}' +
    '@keyframes pwAssemblyNote{0%,16%,100%{transform:translate(0,0) rotate(0);opacity:.96}26%{transform:translate(12px,-3.5px) rotate(-3deg);opacity:.98}40%,68%{transform:translate(29px,-1.6px) rotate(1.5deg);opacity:.98}80%{transform:translate(29px,-1.6px);opacity:0}85%{transform:translate(0,0);opacity:0}92%{opacity:.96}}' +
    '.pw-desk-illustration[data-motion=on] .pw-note-shadow{animation:pwNoteShadow 9s cubic-bezier(.4,.05,.3,1) infinite}' +
    '@keyframes pwNoteShadow{0%,16%,100%{transform:translate(0,0) scaleX(1);opacity:.34}40%,68%{transform:translate(29px,0) scaleX(1.18);opacity:.24}80%,85%{opacity:0}}' +
    /* aide walks with bob, leg swing, arm swing, moving shadow */
    '.pw-desk-illustration[data-motion=on] .pw-assembly-aide{animation:pwAssemblyWalk 12s linear infinite}' +
    '@keyframes pwAssemblyWalk{0%{transform:translateX(-130px);opacity:0}8%{opacity:.85}82%{opacity:.85}100%{transform:translateX(230px);opacity:0}}' +
    '.pw-aide-bob{animation:pwAideBob .62s ease-in-out infinite}' +
    '.pw-desk-illustration:not([data-motion=on]) .pw-aide-bob{animation:none}' +
    '@keyframes pwAideBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.2px)}}' +
    '.pw-leg{transform-box:fill-box;transform-origin:center 6%}' +
    '.pw-desk-illustration[data-motion=on] .pw-leg-l{animation:pwLeg .62s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-leg-r{animation:pwLeg .62s ease-in-out -.31s infinite}' +
    '@keyframes pwLeg{0%,100%{transform:rotate(17deg)}50%{transform:rotate(-17deg)}}' +
    /* vote lights: glow halo + core, staggered ignition */
    '.pw-vote{opacity:.16}.pw-vote-halo{opacity:0}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-a{animation:pwVote 12s 2s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-b{animation:pwVote 12s 2.45s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-c{animation:pwVote 12s 2.9s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-d{animation:pwVote 12s 3.35s ease-in-out infinite}' +
    '@keyframes pwVote{0%,22%,94%,100%{opacity:.16}27%{opacity:1}34%{opacity:.72}42%,80%{opacity:1}}' +
    '.pw-desk-illustration[data-motion=on] .pw-halo-a{animation:pwHalo 12s 2s ease-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-halo-b{animation:pwHalo 12s 2.45s ease-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-halo-c{animation:pwHalo 12s 2.9s ease-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-halo-d{animation:pwHalo 12s 3.35s ease-out infinite}' +
    '@keyframes pwHalo{0%,22%,94%,100%{opacity:0}30%,80%{opacity:.5}}' +
    '.pw-debate-ring{transform-box:fill-box;transform-origin:center}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-ring{animation:pwDebatePulse 6s cubic-bezier(.2,.6,.3,1) infinite}' +
    '@keyframes pwDebatePulse{0%,78%,100%{opacity:0;transform:scale(.82)}14%{opacity:.5}52%{opacity:0;transform:scale(1.55)}}' +
    /* table sheen sweep */
    '.pw-desk-illustration[data-motion=on] .pw-sheen{animation:pwSheen 12s ease-in-out infinite}' +
    '@keyframes pwSheen{0%,55%,100%{transform:translateX(-260px);opacity:0}68%{opacity:.16}82%{transform:translateX(260px);opacity:0}}' +
    '@media(max-width:640px){.pw-dust.dust-opt{display:none}}' +
    '@media(prefers-reduced-motion:reduce){.pw-single-assembly *{animation:none!important}}' +
    '</style>';
  const delegate = (x,y,jacket,skin,hair,flip,cls,hcls,ecls,acls) =>
    '<g class="pw-debate-delegate '+cls+'"><g transform="translate('+x+' '+y+') scale('+flip+' 1)">' +
    '<ellipse cx="2" cy="33" rx="27" ry="5.5" fill="#120d1e" opacity=".42"/>' +
    '<path d="M-23 30V15q2-16 23-16t22 16v15" fill="'+jacket+'" stroke="#241b30" stroke-width="1.5"/>' +
    '<path d="M-23 30V15q2-16 23-16v31z" fill="#ffffff" opacity=".07"/>' +
    '<path d="m-5-2 5 10 7-10" fill="#dacebc"/><path d="m0 7 2 3-1 10-2-10z" fill="#b69468"/>' +
    '<g class="pw-vote-arm '+acls+'"><path d="M-17 6q-9 8-7 19" fill="none" stroke="'+jacket+'" stroke-linecap="round" stroke-width="8"/><circle cx="-24" cy="26" r="3.6" fill="'+skin+'"/></g>' +
    '<g class="pw-head '+hcls+'"><ellipse cx="2" cy="-17" rx="10" ry="13" fill="'+skin+'"/><ellipse cx="-3" cy="-14" rx="4.5" ry="8" fill="#ffffff" opacity=".14"/>' +
    '<path d="M-8-16q-3-13 7-15 13-2 13 12-6-2-8-6-6 5-12 9" fill="'+hair+'"/>' +
    '<path class="pw-eye '+ecls+'" d="M5-17h2.4" stroke="#3a2530" stroke-width="1.6" stroke-linecap="round"/>' +
    '<path d="M4.6-9.4q2.4 1.6 4.6.2" fill="none" stroke="#7a4a44" stroke-width="1.25" stroke-linecap="round"/></g>' +
    '<path d="M15 13q10 7 20 4" fill="none" stroke="'+jacket+'" stroke-linecap="round" stroke-width="8"/><circle cx="35" cy="17" r="3.6" fill="'+skin+'"/></g></g>';
  const pillars = [70,175,280,385,615,720,825,930].map(x => '<g transform="translate('+x+' 0)"><path d="M-4 43h8v109h-8z" fill="#a48aa5" opacity=".27"/><path d="M-10 42h20m-15 104h10" stroke="#d9b9b1" stroke-opacity=".4" stroke-width="2"/></g>').join('');
  const lights = [145,250,355,645,750,855].map(x => '<g><path d="M'+x+' 43v21" stroke="#aaa0be" opacity=".45"/><circle cx="'+x+'" cy="66" r="6" fill="#f7c88b" opacity=".16"/><circle cx="'+x+'" cy="66" r="2.4" fill="#f7c88b" opacity=".75"/></g>').join('');
  const dust = [[430,120,0],[470,96,-3],[512,128,-6],[548,102,-1.5],[492,142,-8],[575,122,-4.5],[452,150,-9.5],[530,84,-2.4]]
    .map((d,i) => '<circle class="pw-dust'+(i%2?' dust-opt':'')+'" cx="'+d[0]+'" cy="'+d[1]+'" r="'+(1.1+(i%3)*.45)+'" fill="#f6d9ae" style="animation-delay:'+d[2]+'s"/>').join('');
  const art = '<svg class="pw-single-assembly" viewBox="0 0 1000 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><linearGradient id="pwa-wall" x2="0" y2="1"><stop stop-color="#141326"/><stop offset=".64" stop-color="#40314c"/><stop offset="1" stop-color="#211b30"/></linearGradient>' +
    '<radialGradient id="pwa-win"><stop stop-color="#f9d4a0"/><stop offset=".6" stop-color="#a47c8c" stop-opacity=".69"/><stop offset="1" stop-color="#453450" stop-opacity=".2"/></radialGradient>' +
    '<linearGradient id="pwa-table" x2="0" y2="1"><stop stop-color="#c79a78"/><stop offset=".45" stop-color="#a97a5f"/><stop offset="1" stop-color="#553748"/></linearGradient>' +
    '<linearGradient id="pwa-skirt" x2="0" y2="1"><stop stop-color="#4c3448"/><stop offset="1" stop-color="#211725"/></linearGradient>' +
    '<radialGradient id="pwa-vignette"><stop offset=".44" stop-color="#11132a" stop-opacity="0"/><stop offset="1" stop-color="#0e1021" stop-opacity=".8"/></radialGradient>' +
    '<radialGradient id="pwa-halo"><stop stop-color="#a8efd3" stop-opacity=".85"/><stop offset="1" stop-color="#a8efd3" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="pwa-sheen" x2="1"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe9c4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<filter id="pwa-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2"/></filter>' +
    '<clipPath id="pwa-tableclip"><ellipse cx="500" cy="150" rx="223" ry="24"/></clipPath></defs>' +
    '<rect width="1000" height="224" fill="url(#pwa-wall)"/>' +
    '<g class="pw-layer-bg"><ellipse class="pw-assembly-lamp" cx="500" cy="96" rx="314" ry="116" fill="url(#pwa-win)" opacity=".55"/>' +
    '<path d="M438 151v-53a62 62 0 0 1 124 0v53z" fill="#90758a" fill-opacity=".28" stroke="#d9ad9a" stroke-opacity=".46" stroke-width="2"/>' +
    '<path d="M500 37v103m-59-37h118m-89-53v92m60-92v92" fill="none" stroke="#cba99c" opacity=".31"/>' + pillars + lights +
    '<path d="M0 64Q500 7 1000 64M0 76Q500 20 1000 76M0 155Q500 119 1000 155" fill="none" stroke="#9e84a0" opacity=".36" stroke-width="2"/></g>' +
    '<path d="M0 166 401 143h198l401 23v58H0z" fill="#251c33"/><path d="M80 224 413 145m-86 79 115-79m231 79-115-79m372 79-343-79" stroke="#7d617f" stroke-opacity=".28"/>' +
    '<g class="pw-layer-mid">' +
    '<g transform="translate(183 146)" opacity=".88"><g class="pw-assembly-aide"><ellipse cx="1" cy="19" rx="13" ry="3" fill="#0f0b1c" opacity=".5"/>' +
    '<g class="pw-aide-bob"><ellipse cx="0" cy="-29" rx="7" ry="9" fill="#bc8d78"/><path d="M-7-33q1-7 8-6 7 1 6 8-4-2-7-4-4 2-7 2" fill="#2c2136"/>' +
    '<path d="M-10 6v-16q0-11 10-11 11 0 11 11V6z" fill="#544465"/><path d="M-10 6v-16q0-11 10-11v27z" fill="#fff" opacity=".08"/>' +
    '<path d="M1-9l11 5 11-6" stroke="#716581" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="m15-14 11 1 1 8-12-1z" fill="#d8bca1"/>' +
    '<path class="pw-leg pw-leg-l" d="M-4 5l-2 13" stroke="#4a3d5c" stroke-width="4.5" stroke-linecap="round"/>' +
    '<path class="pw-leg pw-leg-r" d="M7 5l3 13" stroke="#5d4e72" stroke-width="4.5" stroke-linecap="round"/></g></g></g>' +
    delegate(353,116,'#555477','#cd9b80','#483143',1,'d1','h1','e1','a1') +
    delegate(442,109,'#505f72','#9a674d','#252333',1,'d2','h2','e2','a2') +
    delegate(552,109,'#7f5364','#d7a383','#3c273a',-1,'d3','h3','e3','a3') +
    delegate(647,116,'#4d6473','#ae7962','#352739',-1,'d4','h4','e4','a4') +
    '</g>' +
    '<ellipse cx="500" cy="196" rx="238" ry="15" fill="#0d0a1a" opacity=".55" filter="url(#pwa-soft)"/>' +
    '<path d="M279 152h442l-15 26q-108 17-206 17t-206-17z" fill="url(#pwa-skirt)" stroke="#664b60" stroke-width="2"/>' +
    '<ellipse cx="500" cy="150" rx="223" ry="24" fill="url(#pwa-table)" stroke="#c5987d" stroke-width="1.7"/>' +
    '<g clip-path="url(#pwa-tableclip)"><rect class="pw-sheen" x="430" y="122" width="140" height="56" fill="url(#pwa-sheen)" opacity="0" transform="skewX(-18)"/></g>' +
    '<path class="pw-assembly-arm" d="m460 127 10 12 24-4" fill="none" stroke="#505f72" stroke-linecap="round" stroke-width="8"/><circle cx="494" cy="135" r="3.6" fill="#9a674d"/>' +
    '<circle class="pw-debate-ring" cx="505" cy="142" r="12" fill="none" stroke="#efc78c" stroke-width="1" opacity="0"/>' +
    '<g><circle class="pw-vote-halo pw-halo-a" cx="345" cy="153" r="11" fill="url(#pwa-halo)"/><circle class="pw-vote-halo pw-halo-b" cx="417" cy="157" r="11" fill="url(#pwa-halo)"/><circle class="pw-vote-halo pw-halo-c" cx="581" cy="157" r="11" fill="url(#pwa-halo)"/><circle class="pw-vote-halo pw-halo-d" cx="655" cy="153" r="11" fill="url(#pwa-halo)"/></g>' +
    '<g fill="#a8efd3" stroke="#253a40" stroke-width="1"><circle class="pw-vote pw-vote-a" cx="345" cy="153" r="3.4"/><circle class="pw-vote pw-vote-b" cx="417" cy="157" r="3.4"/><circle class="pw-vote pw-vote-c" cx="581" cy="157" r="3.4"/><circle class="pw-vote pw-vote-d" cx="655" cy="153" r="3.4"/></g>' +
    '<ellipse class="pw-note-shadow" cx="489" cy="153" rx="15" ry="2.6" fill="#2a1a26" opacity=".34"/>' +
    '<g class="pw-assembly-note"><path d="m477 145 23-3 11 6-25 4z" fill="#f1d3a6"/><path d="m477 145 23-3 4 2-24 3z" fill="#fff" opacity=".35"/><path d="m486 147 13-3" stroke="#9d735f" stroke-width="1"/></g>' +
    '<path d="m569 144 18-5 13 4-20 5zm-177-1 20-3 7 5-20 4z" fill="#dcc2a5" opacity=".87"/>' +
    '<path d="M500 156V145m0 0 7-4" stroke="#43313f" fill="none" stroke-width="2.5" stroke-linecap="round"/>' +
    dust +
    '<g class="pw-layer-fg"><path d="M0 200q37-38 84-18 30-16 68 5l45 37H0zm1000 0q-37-38-84-18-30-16-68 5l-45 37h197z" fill="#18152a"/></g>' +
    '<rect width="1000" height="224" fill="url(#pwa-vignette)" pointer-events="none"/></svg>';
  window.PWStudyDeskIllustration = function () {
    queueMicrotask(function () {
      const caption = document.querySelector('.pw-desk-illustration figcaption');
      if (caption) caption.textContent = 'A single animated illustration of a political assembly: delegates confer around a table, raise their hands to vote as the voting lights turn on in sequence, a document moves across the table, and an aide passes behind them.';
    });
    return css + art;
  };

  /* v67 self-heal: if home rendered before this script executed (stale SW
     shell / cache mix), figure is empty dark panel. Inject art + watch. */
  function pwHealBanner(){
    document.querySelectorAll('.pw-desk-illustration').forEach(function(fig){
      if(!fig.querySelector('.pw-single-assembly')){
        fig.insertAdjacentHTML('afterbegin', window.PWStudyDeskIllustration());
      }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',pwHealBanner);
  else pwHealBanner();
  var pwObs=new MutationObserver(function(){
    pwHealBanner();
    if(document.querySelector('.pw-single-assembly')) pwObs.disconnect();
  });
  pwObs.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){pwObs.disconnect();},30000);
})();
