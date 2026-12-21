/* Political World: one continuous illustrated assembly scene. */
(function () {
  'use strict';
  const css = '<style>' +
    '.pw-desk-illustration:has(.pw-single-assembly){display:block}' +
    '.pw-single-assembly{display:block;width:100%;height:100%;overflow:hidden}' +
    '#pw-desk-caption.pw-study-desk-caption{font-size:clamp(1.02rem,1.75vw,1.375rem);font-weight:745;line-height:1.2;padding-top:.62rem;padding-bottom:1.2rem}' +
    '.pw-desk-illustration[data-motion=on] .pw-assembly-arm{transform-box:fill-box;transform-origin:16% 75%;animation:pwAssemblyHand 6s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-assembly-note{animation:pwAssemblyNote 9s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-assembly-aide{animation:pwAssemblyWalk 12s linear infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-assembly-lamp{animation:pwAssemblyGlow 8s ease-in-out infinite}' +
    '@keyframes pwAssemblyHand{0%,65%,100%{transform:rotate(0)}28%{transform:rotate(-11deg)}}' +
    '@keyframes pwAssemblyNote{0%,18%,100%{transform:translate(0,0);opacity:.95}38%,70%{transform:translate(28px,-2px);opacity:.95}82%{transform:translate(28px,-2px);opacity:0}86%{transform:translate(0,0);opacity:0}}' +
    '@keyframes pwAssemblyWalk{0%{transform:translateX(-120px);opacity:0}20%,70%{opacity:.8}100%{transform:translateX(215px);opacity:0}}' +
    '@keyframes pwAssemblyGlow{0%,100%{opacity:.45}50%{opacity:.7}}' +
    '.pw-single-assembly .pw-vote{opacity:.18}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-a{animation:pwVote 12s 2s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-b{animation:pwVote 12s 2.45s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-c{animation:pwVote 12s 2.9s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-d{animation:pwVote 12s 3.35s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-ring{transform-box:fill-box;transform-origin:center;animation:pwDebatePulse 6s ease-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-delegate{transform-box:fill-box;transform-origin:center 85%;animation:pwDebateLean 12s ease-in-out infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-debate-delegate:nth-of-type(2n){animation-delay:1.8s}' +
    '@keyframes pwVote{0%,23%,93%,100%{opacity:.18}32%,79%{opacity:1}}' +
    '@keyframes pwDebatePulse{0%,76%,100%{opacity:0;transform:scale(.86)}15%{opacity:.5}51%{opacity:0;transform:scale(1.5)}}' +
    '@keyframes pwDebateLean{0%,36%,92%,100%{transform:none}48%,58%{transform:translateY(-3px) rotate(-2deg)}72%,80%{transform:translateY(-1px) rotate(2deg)}}' +
    '@media(prefers-reduced-motion:reduce){.pw-single-assembly *{animation:none!important}}' +
    '</style>';
  const delegate = (x,y,jacket,skin,hair,flip) =>
    '<g transform="translate('+x+' '+y+') scale('+flip+' 1)"><path d="M-23 30V15q2-16 23-16t22 16v15" fill="'+jacket+'" stroke="#241b30" stroke-width="1.5"/><path d="m-5-2 5 10 7-10" fill="#dacebc"/><path d="m0 7 2 3-1 10-2-10z" fill="#b69468"/><ellipse cx="2" cy="-17" rx="10" ry="13" fill="'+skin+'"/><path d="M-8-16q-3-13 7-15 13-2 13 12-6-2-8-6-6 5-12 9" fill="'+hair+'"/><path d="M5-17h2m-2 7h3" stroke="#472f36" stroke-width="1.25" stroke-linecap="round"/><path d="M15 13q10 7 20 4" fill="none" stroke="'+jacket+'" stroke-linecap="round" stroke-width="8"/><circle cx="35" cy="17" r="3.6" fill="'+skin+'"/></g>';
  const pillars = [70,175,280,385,615,720,825,930].map(x => '<g transform="translate('+x+' 0)"><path d="M-4 43h8v109h-8z" fill="#a48aa5" opacity=".27"/><path d="M-10 42h20m-15 104h10" stroke="#d9b9b1" stroke-opacity=".4" stroke-width="2"/></g>').join('');
  const lights = [145,250,355,645,750,855].map(x => '<g><path d="M'+x+' 43v21" stroke="#aaa0be" opacity=".45"/><circle cx="'+x+'" cy="66" r="2.4" fill="#f7c88b" opacity=".7"/></g>').join('');
  const art = '<svg class="pw-single-assembly" viewBox="0 0 1000 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><linearGradient id="pwa-wall" x2="0" y2="1"><stop stop-color="#141326"/><stop offset=".64" stop-color="#40314c"/><stop offset="1" stop-color="#211b30"/></linearGradient><radialGradient id="pwa-win"><stop stop-color="#f9d4a0"/><stop offset=".6" stop-color="#a47c8c" stop-opacity=".69"/><stop offset="1" stop-color="#453450" stop-opacity=".2"/></radialGradient><linearGradient id="pwa-table" x2="0" y2="1"><stop stop-color="#b78a6d"/><stop offset="1" stop-color="#553748"/></linearGradient><linearGradient id="pwa-skirt" x2="0" y2="1"><stop stop-color="#4c3448"/><stop offset="1" stop-color="#211725"/></linearGradient><radialGradient id="pwa-vignette"><stop offset=".44" stop-color="#11132a" stop-opacity="0"/><stop offset="1" stop-color="#0e1021" stop-opacity=".8"/></radialGradient></defs>' +
    '<rect width="1000" height="224" fill="url(#pwa-wall)"/><ellipse class="pw-assembly-lamp" cx="500" cy="96" rx="314" ry="116" fill="url(#pwa-win)" opacity=".55"/>' +
    '<path d="M0 64Q500 7 1000 64M0 76Q500 20 1000 76M0 155Q500 119 1000 155" fill="none" stroke="#9e84a0" opacity=".36" stroke-width="2"/>' +
    '<path d="M438 151v-53a62 62 0 0 1 124 0v53z" fill="#90758a" fill-opacity=".28" stroke="#d9ad9a" stroke-opacity=".46" stroke-width="2"/><path d="M500 37v103m-59-37h118m-89-53v92m60-92v92" fill="none" stroke="#cba99c" opacity=".31"/>' + pillars+lights+
    '<path d="M0 166 401 143h198l401 23v58H0z" fill="#251c33"/><path d="M80 224 413 145m-86 79 115-79m231 79-115-79m372 79-343-79" stroke="#7d617f" stroke-opacity=".28"/>' +
    '<g transform="translate(183 146)" opacity=".77"><g class="pw-assembly-aide"><ellipse cx="0" cy="-29" rx="7" ry="9" fill="#bc8d78"/><path d="M-10 6v-16q0-11 10-11 11 0 11 11V6z" fill="#544465"/><path d="M0-8l12 5 11-7M-4 5l-3 12m13-12 7 11" stroke="#716581" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="m15-14 11 1 1 8-12-1z" fill="#d8bca1"/></g></g>' +
    '<g class="pw-debate-delegate">'+ delegate(353,116,'#555477','#cd9b80','#483143',1) +'</g>'+'<g class="pw-debate-delegate">'+ delegate(442,109,'#505f72','#9a674d','#252333',1) +'</g>'+'<g class="pw-debate-delegate">'+ delegate(552,109,'#7f5364','#d7a383','#3c273a',-1) +'</g>'+'<g class="pw-debate-delegate">'+ delegate(647,116,'#4d6473','#ae7962','#352739',-1) +'</g>'+
    '<path d="M279 152h442l-15 26q-108 17-206 17t-206-17z" fill="url(#pwa-skirt)" stroke="#664b60" stroke-width="2"/><ellipse cx="500" cy="150" rx="223" ry="24" fill="url(#pwa-table)" stroke="#c5987d" stroke-width="1.7"/>' +
    '<path class="pw-assembly-arm" d="m460 127 10 12 24-4" fill="none" stroke="#505f72" stroke-linecap="round" stroke-width="8"/><circle cx="494" cy="135" r="3.6" fill="#9a674d"/>' +
    '<circle class="pw-debate-ring" cx="505" cy="142" r="12" fill="none" stroke="#efc78c" stroke-width="1" opacity="0"/><g fill="#a8efd3" stroke="#253a40" stroke-width="1"><circle class="pw-vote pw-vote-a" cx="345" cy="153" r="3.4"/><circle class="pw-vote pw-vote-b" cx="417" cy="157" r="3.4"/><circle class="pw-vote pw-vote-c" cx="581" cy="157" r="3.4"/><circle class="pw-vote pw-vote-d" cx="655" cy="153" r="3.4"/></g>' +
    '<g class="pw-assembly-note"><path d="m477 145 23-3 11 6-25 4z" fill="#f1d3a6"/><path d="m486 147 13-3" stroke="#9d735f" stroke-width="1"/></g><path d="m569 144 18-5 13 4-20 5zm-177-1 20-3 7 5-20 4z" fill="#dcc2a5" opacity=".87"/><path d="M500 156V145m0 0 7-4" stroke="#43313f" fill="none" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M0 200q37-38 84-18 30-16 68 5l45 37H0zm1000 0q-37-38-84-18-30-16-68 5l-45 37h197z" fill="#18152a"/><rect width="1000" height="224" fill="url(#pwa-vignette)" pointer-events="none"/></svg>';
  window.PWStudyDeskIllustration = function () {
    queueMicrotask(function () {
      const caption = document.querySelector('.pw-desk-illustration figcaption');
      if (caption) caption.textContent = 'A single animated illustration of a political assembly: delegates confer around a table, a document moves across the table, and an aide passes behind them, and voting lights turn on in sequence.';
    });
    return css + art;
  };
})();
