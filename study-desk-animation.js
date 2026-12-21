/* Original editorial illustrations; scenes are symbolic, not historical reenactments. */
(function(){
  const person=(x,y,skin,suit,hair,opts={})=>`<g transform="translate(${x} ${y})"><g class="${opts.motion||''}">
    <ellipse cx="0" cy="45" rx="23" ry="5" fill="#11101a" opacity=".25"/>
    <path d="M-21 41V14q2-16 21-16t21 16v27z" fill="${suit}"/>
    <path d="M-8 0 0 13 8 0" fill="#eadbd0"/>${opts.tie?'<path d="m0 7 3 12-3 5-3-5z" fill="#d2955d"/>':''}
    <path d="M-4 1v-11h8V1q-4 5-8 0" fill="${skin}"/>
    <path d="M-12-23q0-14 12-14t12 14v7q-4 14-12 14t-12-14z" fill="${skin}"/>
    <path d="M-13-22q-4-19 13-19 14 0 13 17-6-3-8-8-10 6-18 10" fill="${hair}"/>
    ${opts.beard?'<path d="M-11-14q11 11 22 0-2 18-11 18t-11-18" fill="'+hair+'"/>':''}
    <path d="M-7-20h2m10 0h2m-8 8h2" stroke="#30252d" stroke-width="1.3" stroke-linecap="round"/>
    ${opts.glasses?'<path d="M-10-23h8v6h-8zm12 0h8v6H2zm-4 2h4" stroke="#202034" stroke-width="1.3" fill="none"/>':''}
    ${opts.gesture?`<path class="pw-desk-gesture" d="M${opts.gesture*15} 16 ${opts.gesture*30} 20 ${opts.gesture*42} 8" stroke="${suit}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="${opts.gesture*42}" cy="8" r="4" fill="${skin}"/>`:''}
  </g></g>`;
  const arch=(x,w,fill,edge)=>`<path d="M${x} 126V61a${w/2} ${w/2} 0 0 1 ${w} 0v65z" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="#fff3e5" opacity=".87" text-anchor="middle" font-size="9" font-weight="650" letter-spacing=".45">${t}</text>`;
  const wrap=(name,body)=>`<svg class="pw-desk-scene pw-desk-scene--${name}" viewBox="0 0 380 156" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const courtyard=wrap('debate',`
    <defs><linearGradient id="pwSceneD" x2="1" y2="1"><stop stop-color="#19142f"/><stop offset="1" stop-color="#69445c"/></linearGradient></defs>
    <path d="M0 0h380v156H0z" fill="url(#pwSceneD)"/>
    <circle cx="291" cy="48" r="36" fill="#f5b77e" opacity=".26"/><circle cx="291" cy="48" r="25" fill="#f8c895" opacity=".17"/>
    ${arch(29,84,'#3b2942','#b68689')}${arch(148,84,'#412a49','#b68689')}${arch(267,84,'#573453','#b68689')}
    <path d="M0 109h380v47H0z" fill="#282139"/><path d="M0 122h380m-380 15h380" stroke="#a27a86" opacity=".24"/>
    <path d="M20 47h12v69H20zm94 0h14v69h-14zm121 0h14v69h-14zM351 47h13v69h-13z" fill="#ac7380"/>
    <path d="M18 43h17m77 0h18m103 0h18m98 0h18" stroke="#e6b09c" stroke-width="4"/>
    ${person(125,92,'#e3aa83','#8f5673','#ddd2c5',{beard:true,gesture:1,motion:'pw-desk-breathe'})}
    ${person(254,92,'#d9956e','#4c777d','#372438',{beard:true,gesture:-1,motion:'pw-desk-listen'})}
    <path d="M142 114h96l-8 10h-80z" fill="#c9916f"/><path d="M158 123h7v17h-7zm56 0h7v17h-7z" fill="#815566"/>
    <g class="pw-desk-document"><path d="m173 106 24-5 13 10-26 4z" fill="#ecd4a6"/><path d="m181 107 12-3m-8 5 12-3" stroke="#956c5d" stroke-width="1"/></g>
    ${label(125,147,'PLATO')}${label(254,147,'ARISTOTLE')}
  `);
  const chamber=wrap('assembly',`
    <defs><linearGradient id="pwSceneA" x2="1" y2="1"><stop stop-color="#18353d"/><stop offset="1" stop-color="#4a515e"/></linearGradient></defs>
    <path d="M0 0h380v156H0z" fill="url(#pwSceneA)"/>
    <path d="M28 106V34l162-19 162 19v72" fill="#24434d" stroke="#6e9292" stroke-width="2"/>
    <path d="M57 102V48h266v54M78 48v54m49-54v54m126-54v54m49-54v54" fill="none" stroke="#86a8a1" stroke-width="2" opacity=".54"/>
    <path d="M36 105h309v20H36zM12 127h356v29H12z" fill="#243442" stroke="#6c8584" stroke-width="2"/>
    ${person(190,88,'#a36a48','#4d6e96','#262330',{tie:true,glasses:true,gesture:1,motion:'pw-desk-breathe'})}
    ${person(108,106,'#b67c60','#866670','#3b3044',{motion:'pw-desk-listen'})}
    ${person(272,106,'#cf9765','#916b4f','#4c3140',{motion:'pw-desk-listen'})}
    <path d="M54 125h272v13H54zm110-18h51v25h-51z" fill="#825d5b" stroke="#e2ad81" stroke-width="2"/>
    <path class="pw-desk-document" d="m180 103 20-3 6 5-21 3z" fill="#ffe1a7"/>
    <g class="pw-desk-walker" fill="none" stroke-linecap="round"><circle cx="40" cy="109" r="5" fill="#d9aa85"/><path d="m40 118 0 13m0-11-7 7m8-7 7 5" stroke="#ba7c73" stroke-width="4"/><path class="pw-desk-step" d="m40 130-6 9m7-9 6 8" stroke="#c9b2b1" stroke-width="3"/></g>
    ${label(190,150,'B. R. AMBEDKAR')}
  `);
  const archive=wrap('archive',`
    <defs><linearGradient id="pwSceneR" x2="1" y2="1"><stop stop-color="#342645"/><stop offset="1" stop-color="#754b64"/></linearGradient></defs>
    <path d="M0 0h380v156H0z" fill="url(#pwSceneR)"/>
    <path d="M52 43h105v71H52z M225 34h103v80H225z" fill="#2f263e" stroke="#967489" stroke-width="2"/>
    <path d="M52 65h105m-105 24h105m68-28h103m-103 27h103" stroke="#ae7b8a" stroke-width="3"/>
    <path d="M60 50v13m10-17v17m9-12v12m11-17v17m10-9v9m17 7v16m8-11v11m10-16v16m11-13v13m93-43v15m10-18v18m12-14v14m10-19v19m13-12v12m10 5v19m12-16v16m9-11v11" stroke="#d7a390" stroke-width="4" opacity=".65"/>
    <path d="M0 119h380v37H0z" fill="#392a42"/><path d="M0 137h380" stroke="#795966" stroke-width="1" opacity=".55"/>
    ${person(116,93,'#e6b092','#786b88','#eee0ce',{gesture:1,motion:'pw-desk-listen'})}
    <path d="m104 81 7 3 7-3" fill="none" stroke="#eadacc" stroke-width="2" stroke-linecap="round"/>
    <path d="M151 118h126v13H151zm10 13h7v12h-7zm94 0h7v12h-7z" fill="#a47373"/>
    <g class="pw-desk-document"><path d="M202 68h49v49h-49z" fill="#e7d2b8"/><path d="M212 75h29v21h-29z" fill="#a28c89"/>
      <path d="M220 95v-4q0-5 6-5t6 5v4m-10-15q0-4 4-4t4 4v3q-2 6-4 6t-4-6z" fill="#514854"/><path d="M223 81q0-7 7-3l-4 3zm1 4h4" stroke="#514854" stroke-width="1"/>
      <text x="227" y="105" fill="#4e3946" text-anchor="middle" font-size="7" font-weight="700">DICTATORSHIP</text><path d="M211 110h31" stroke="#9d7e7e"/>
    </g>
    ${label(116,147,'ALBERT EINSTEIN')}${label(227,147,'HITLER · ARCHIVE')}
  `);
  window.PWStudyDeskIllustration=()=>courtyard+chamber+archive;
})();
