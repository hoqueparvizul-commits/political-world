/* Political World v70: flags, more delegates, fixed hands, detailed realistic illustrated assembly scene.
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
    '.pw-vote-arm{transform-box:fill-box;transform-origin:88% 12%}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-arm{animation:pwVoteArm 12s cubic-bezier(.34,1.3,.5,1) infinite}' +
    '.pw-desk-illustration[data-motion=on] .pw-vote-arm.a2{animation-delay:.45s}.pw-desk-illustration[data-motion=on] .pw-vote-arm.a3{animation-delay:.9s}.pw-desk-illustration[data-motion=on] .pw-vote-arm.a4{animation-delay:1.35s}' +
    '@keyframes pwVoteArm{0%,20%,92%,100%{transform:rotate(0)}24%{transform:rotate(6deg)}31%{transform:rotate(-138deg)}35%{transform:rotate(-128deg)}39%,76%{transform:rotate(-132deg)}84%{transform:rotate(-18deg)}88%{transform:rotate(3deg)}}' +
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
    '.pw-mouth{transform-box:fill-box;transform-origin:center}.pw-desk-illustration[data-motion=on] .pw-mouth{animation:pwTalk 3.8s ease-in-out infinite}.pw-desk-illustration[data-motion=on] .pw-mouth.m2{animation-delay:-1.3s}.pw-desk-illustration[data-motion=on] .pw-mouth.m3{animation-delay:-2.2s}.pw-desk-illustration[data-motion=on] .pw-mouth.m4{animation-delay:-.7s}@keyframes pwTalk{0%,58%,100%{transform:scaleY(1)}66%{transform:scaleY(1.7)}74%{transform:scaleY(.7)}82%{transform:scaleY(1.4)}}.pw-brow{transform-box:fill-box;transform-origin:center}.pw-desk-illustration[data-motion=on] .pw-brow{animation:pwBrow 7s ease-in-out infinite}@keyframes pwBrow{0%,100%{transform:translateY(0)}30%{transform:translateY(-.7px)}55%{transform:translateY(.3px)}}.pw-hand{transform-box:fill-box;transform-origin:center 12%}.pw-desk-illustration[data-motion=on] .pw-vote-arm .pw-hand{animation:pwHandWave 12s ease-in-out infinite}@keyframes pwHandWave{0%,30%,84%,100%{transform:rotate(0)}42%{transform:rotate(-7deg)}54%{transform:rotate(5deg)}66%{transform:rotate(-5deg)}}.pw-mic-dot{opacity:.25}.pw-desk-illustration[data-motion=on] .pw-mic-dot{animation:pwMicBlink 4.4s ease-in-out infinite}.pw-desk-illustration[data-motion=on] .pw-mic-dot.md2{animation-delay:-2.2s}@keyframes pwMicBlink{0%,100%{opacity:.25}50%{opacity:1}}.pw-paper-edge{transform-box:fill-box;transform-origin:left center}.pw-desk-illustration[data-motion=on] .pw-paper-edge{animation:pwFlutter 5.6s ease-in-out infinite}@keyframes pwFlutter{0%,100%{transform:rotate(0)}50%{transform:rotate(-2.4deg) translateY(-.6px)}}.pw-glass-shine{opacity:.5}.pw-desk-illustration[data-motion=on] .pw-glass-shine{animation:pwGlass 9s ease-in-out infinite}@keyframes pwGlass{0%,100%{opacity:.28}50%{opacity:.75}}.pw-curtain{opacity:.5}.pw-desk-illustration[data-motion=on] .pw-curtain{animation:pwCurtain 14s ease-in-out infinite alternate}@keyframes pwCurtain{from{transform:translateX(0)}to{transform:translateX(2.5px)}}@media(max-width:640px){.pw-dust.dust-opt{display:none}}' +
    '.pw-flag{transform-box:fill-box;transform-origin:left center}.pw-desk-illustration[data-motion=on] .pw-flag{animation:pwFlagWave 3.6s ease-in-out infinite alternate}.pw-desk-illustration[data-motion=on] .pw-flag.f2{animation-delay:-1.2s}.pw-desk-illustration[data-motion=on] .pw-flag.f3{animation-delay:-2.3s}@keyframes pwFlagWave{from{transform:skewY(0) scaleX(1)}to{transform:skewY(-2.2deg) scaleX(.97)}}.pw-attendee{opacity:.82}.pw-desk-illustration[data-motion=on] .pw-attendee{animation:pwBreathe 5.4s ease-in-out infinite}.pw-globe-spin{transform-box:fill-box;transform-origin:center}.pw-desk-illustration[data-motion=on] .pw-globe-spin{animation:pwGlobe 18s linear infinite}@keyframes pwGlobe{from{transform:rotate(0)}to{transform:rotate(360deg)}}@media(max-width:640px){.pw-attendee.opt{display:none}}' +
    '@media(prefers-reduced-motion:reduce){.pw-single-assembly *{animation:none!important}}' +
    '</style>';
  const delegate = (x,y,jacket,skin,hair,flip,cls,hcls,ecls,acls) => {
    const mcls='m'+cls.slice(1), glasses=(cls==='d2'||cls==='d4');
    return '<g class="pw-debate-delegate '+cls+'"><g transform="translate('+x+' '+y+') scale('+flip+' 1)">' +
    '<ellipse cx="2" cy="34" rx="29" ry="5.5" fill="#120d1e" opacity=".45"/>' +
    /* torso: shaded jacket, lapels, shirt, tie, buttons, pocket square, folds */
    '<path d="M-24 31V15q2-17 24-17t23 17v16" fill="'+jacket+'" stroke="#241b30" stroke-width="1.5"/>' +
    '<path d="M-24 31V15q2-17 24-17v33z" fill="#ffffff" opacity=".08"/>' +
    '<path d="M8-2q13 2 15 17v16H8z" fill="#000000" opacity=".16"/>' +
    '<path d="m-6-2 6 12 8-12-3 16H-2z" fill="#e8dcc8"/><path d="m0 9 2.2 3.4L1 22l-2.4-9.6z" fill="#8c5a6b"/><path d="m.2 8.6 2 0-1 3z" fill="#6e4354"/>' +
    '<path d="M-6-2 0 10-9 18-13 2zM8-2 0 10 10 18l4-16z" fill="#000000" opacity=".22"/>' +
    '<path d="M-6-2 0 10M8-2 0 10" stroke="#ffffff" stroke-opacity=".14" fill="none"/>' +
    '<circle cx="-11" cy="24" r="1.5" fill="#d9c49a"/><circle cx="14" cy="13" r="1.3" fill="#d9c49a" opacity=".8"/>' +
    '<path d="m13 7 6-2-1 5z" fill="#f3e7d3"/><path d="M-18 12q4 8 3 17M18 14q-3 7-2 15" stroke="#000" stroke-opacity=".18" fill="none"/>' +
    /* vote arm: sleeve shading, cuff, hand with fingers */
    '<g class="pw-vote-arm '+acls+'"><path d="M-17 6q-9 8-7 19" fill="none" stroke="'+jacket+'" stroke-linecap="round" stroke-width="8.5"/>' +
    '<path d="M-19 9q-6 7-5 15" fill="none" stroke="#fff" stroke-opacity=".14" stroke-linecap="round" stroke-width="2.6"/>' +
    '<path d="M-27 22l6 2-1 4-6-2z" fill="#e8dcc8"/>' +
    '<g class="pw-hand"><ellipse cx="-24" cy="28" rx="3.4" ry="4.4" fill="'+skin+'"/>' +
    '<path d="M-27 30v3.4M-24.6 31v3.8M-22.2 30.6v3.2" stroke="'+skin+'" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M-20.8 27q2.6.6 2.2 3" fill="none" stroke="'+skin+'" stroke-width="1.6" stroke-linecap="round"/></g></g>' +
    /* head: neck shadow, ears, face shading, nose, brows, eyes, mouth, hair strands */
    '<path d="M-3-6h9v6q-4.5 3-9 0z" fill="'+skin+'"/><path d="M-3-6h9v3q-4.5 2-9 0z" fill="#000" opacity=".18"/>' +
    '<g class="pw-head '+hcls+'"><ellipse cx="-7.6" cy="-16" rx="2.4" ry="3.6" fill="'+skin+'"/><ellipse cx="11.6" cy="-16" rx="2.4" ry="3.6" fill="'+skin+'"/>' +
    '<ellipse cx="2" cy="-17" rx="10.2" ry="13.2" fill="'+skin+'"/><ellipse cx="-3" cy="-14" rx="4.6" ry="8.4" fill="#ffffff" opacity=".15"/>' +
    '<path d="M8-27q4.4 5 3.6 13-.6 7-4.6 10 3-8 1-23" fill="#000" opacity=".10"/>' +
    '<path d="M-8-16q-3-14 7-16 14-2 14 13-6-2-9-7-6 5-12 10" fill="'+hair+'"/>' +
    '<path d="M-6-26q6-5 13-2M-7-22q5-6 12-5" stroke="#fff" stroke-opacity=".13" fill="none" stroke-width="1.3"/>' +
    '<path class="pw-brow" d="M3.6-20.6q3-1.4 5.6-.2" fill="none" stroke="#3a2530" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path class="pw-eye '+ecls+'" d="M5-17.2h2.6" stroke="#2c1c26" stroke-width="1.8" stroke-linecap="round"/>' +
    '<circle cx="6.3" cy="-17.2" r=".75" fill="#fff" opacity=".85"/>' +
    (glasses?'<g fill="none" stroke="#2b2438" stroke-width="1.15"><circle cx="6.3" cy="-17.2" r="4.1"/><path d="M2.2-17.6-6-19"/></g>':'') +
    '<path d="M8.6-15.4q1.8 2.6.2 4.4" fill="none" stroke="#00000033" stroke-width="1.2" stroke-linecap="round"/>' +
    '<path class="pw-mouth '+mcls+'" d="M4.4-8.8q2.6 1.8 5 .2" fill="none" stroke="#7a4a44" stroke-width="1.35" stroke-linecap="round"/>' +
    '<ellipse cx="9.4" cy="-11.6" rx="2.2" ry="1.5" fill="#c97b6a" opacity=".28"/></g>' +
    /* resting arm + hand fingers on table */
    '<path d="M15 13q7 6 13 5" fill="none" stroke="'+jacket+'" stroke-linecap="round" stroke-width="8.5"/>' +
    '<path d="M17 11q6 5 11 5" fill="none" stroke="#fff" stroke-opacity=".13" stroke-linecap="round" stroke-width="2.4"/>' +
    '<ellipse cx="29.5" cy="18" rx="3.2" ry="2.6" fill="'+skin+'"/><path d="M31.8 16.6l2.4.7M32 18.4l2.4.2" stroke="'+skin+'" stroke-width="1.5" stroke-linecap="round"/></g></g>';
  };
  const pillars = [70,175,280,385,615,720,825,930].map(x => '<g transform="translate('+x+' 0)"><path d="M-4 43h8v109h-8z" fill="#a48aa5" opacity=".27"/><path d="M-10 42h20m-15 104h10" stroke="#d9b9b1" stroke-opacity=".4" stroke-width="2"/></g>').join('');
  const lights = [145,250,355,645,750,855].map(x => '<g><path d="M'+x+' 43v21" stroke="#aaa0be" opacity=".45"/><circle cx="'+x+'" cy="66" r="6" fill="#f7c88b" opacity=".16"/><circle cx="'+x+'" cy="66" r="2.4" fill="#f7c88b" opacity=".75"/></g>').join('');
  const dust = [[430,120,0],[470,96,-3],[512,128,-6],[548,102,-1.5],[492,142,-8],[575,122,-4.5],[452,150,-9.5],[530,84,-2.4]]
    .map((d,i) => '<circle class="pw-dust'+(i%2?' dust-opt':'')+'" cx="'+d[0]+'" cy="'+d[1]+'" r="'+(1.1+(i%3)*.45)+'" fill="#f6d9ae" style="animation-delay:'+d[2]+'s"/>').join('');

  const flag=(x,cls,inner)=>'<g transform="translate('+x+' 58)"><path d="M0 0v64" stroke="#cbb8a0" stroke-width="2.2"/><circle cx="0" cy="-2" r="2.6" fill="#d9b978"/><g class="pw-flag '+cls+'"><path d="M1 1q13-3 26 0v17q-13-3-26 0z" fill="#888"/>'+inner+'</g></g>';
  const stripes=(a,b,c)=>'<path d="M1 1q13-3 26 0v5.7q-13-3-26 0z" fill="'+a+'"/><path d="M1 6.7q13-3 26 0v5.6q-13-3-26 0z" fill="'+b+'"/><path d="M1 12.3q13-3 26 0v5.7q-13-3-26 0z" fill="'+c+'"/>';
  const flags =
    flag(348,'f1',stripes('#e07a2f','#f5efe2','#2e7d4f')+'<circle cx="14" cy="9.5" r="2.6" fill="none" stroke="#2b3a8f" stroke-width="1"/>')+ /* India */
    flag(418,'f2',stripes('#b03a3a','#f2ead8','#b03a3a')+'<rect x="1" y="1" width="12" height="9" fill="#2b3a6e"/>')+ /* USA-ish */
    flag(488,'f3','<rect x="1" y="1" width="26" height="17" fill="#27407a"/><path d="M1 1l26 17M27 1L1 18M14 1v17M1 9.5h26" stroke="#e8e2d2" stroke-width="2.4"/><path d="M14 1v17M1 9.5h26" stroke="#b03a3a" stroke-width="1.4"/>')+ /* UK */
    flag(558,'f1','<rect x="1" y="1" width="8.7" height="17" fill="#2b4a8f"/><rect x="9.7" y="1" width="8.6" height="17" fill="#f2ead8"/><rect x="18.3" y="1" width="8.7" height="17" fill="#b03a3a"/>')+ /* France */
    flag(628,'f2','<rect x="1" y="1" width="26" height="17" fill="#5b8fd6"/><circle cx="14" cy="9.5" r="5" fill="none" stroke="#fff" stroke-width="1.2"/><path d="M14 4.5v10M9 9.5h10" stroke="#fff" stroke-width=".8"/>')+ /* UN */
    flag(698,'f3','<rect x="1" y="1" width="26" height="17" fill="#f5f0e6"/><circle cx="14" cy="9.5" r="4.4" fill="#c0392b"/>')+ /* Japan */
    flag(768,'f1',stripes('#2a2a2a','#b03a3a','#d9a441'))+ /* Germany */
    flag(838,'f2','<rect x="1" y="1" width="26" height="17" fill="#2e7d4f"/><path d="M14 3l9 6.5-9 6.5-9-6.5z" fill="#f2c94c"/><circle cx="14" cy="9.5" r="3.4" fill="#2b4a8f"/>')+ /* Brazil */
    flag(902,'f3',stripes('#c0392b','#f2ead8','#2b4a8f')+'<path d="M1 1l11 8.5L1 18z" fill="#2e7d4f"/>'); /* South Africa */
  const attendee=(x,y,skin,cloth,opt)=>'<g class="pw-attendee'+(opt?' opt':'')+'" transform="translate('+x+' '+y+')"><path d="M-11 18v-6q0-9 11-9t11 9v6z" fill="'+cloth+'"/><ellipse cx="0" cy="-8" rx="6" ry="7.6" fill="'+skin+'"/><path d="M-6-10q0-7 6-7t6 7q-6-3-12 0" fill="#2c2136"/></g>';
  const attendees =
    attendee(150,128,'#cd9b80','#4a4460',0)+attendee(186,122,'#9a674d','#5c4a56',1)+attendee(222,130,'#d7a383','#44566a',0)+
    attendee(778,130,'#ae7962','#54465e',0)+attendee(814,122,'#cd9b80','#4d5a4a',1)+attendee(850,128,'#9a674d','#5e4a3e',0);
  const bookshelf=(x)=>'<g transform="translate('+x+' 92)" opacity=".9"><rect x="-34" y="-30" width="68" height="76" rx="3" fill="#2e2238" stroke="#6b5270"/><path d="M-34-6h68M-34 20h68" stroke="#6b5270"/>'+
    [-28,-20,-12,-3,5,13,21].map((bx,i)=>'<rect x="'+bx+'" y="-26" width="6" height="19" fill="'+['#8c5a6b','#4d6473','#7a6a3e','#555477','#6e4354','#3e5c50','#7f5364'][i]+'"/>').join('')+
    [-26,-17,-8,1,10,19].map((bx,i)=>'<rect x="'+bx+'" y="0" width="6.5" height="19" fill="'+['#4d6473','#7f5364','#555477','#8c5a6b','#3e5c50','#7a6a3e'][i]+'"/>').join('')+
    [-24,-14,-4,7,17].map((bx,i)=>'<rect x="'+bx+'" y="26" width="7" height="18" fill="'+['#6e4354','#3e5c50','#8c5a6b','#4d6473','#555477'][i]+'"/>').join('')+'</g>';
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
    '<path d="M500 37v103m-59-37h118m-89-53v92m60-92v92" fill="none" stroke="#cba99c" opacity=".31"/>' + pillars + lights + flags + bookshelf(52) + bookshelf(948) +
    '<g class="pw-curtain" fill="#5b3350"><path d="M0 0h64q-14 90 6 168H0z" opacity=".55"/><path d="M1000 0h-64q14 90-6 168h70z" opacity=".55"/></g>' +'<g opacity=".5"><circle cx="500" cy="58" r="17" fill="none" stroke="#d9b978" stroke-width="1.6"/><path d="M500 46v24M489 58h22M493 49q7 6 14 0" stroke="#d9b978" fill="none"/></g>' +'<path d="M0 64Q500 7 1000 64M0 76Q500 20 1000 76M0 155Q500 119 1000 155" fill="none" stroke="#9e84a0" opacity=".36" stroke-width="2"/></g>' +
    '<path d="M0 166 401 143h198l401 23v58H0z" fill="#251c33"/><path d="M80 224 413 145m-86 79 115-79m231 79-115-79m372 79-343-79" stroke="#7d617f" stroke-opacity=".28"/>' +
    '<g class="pw-layer-mid">' + attendees +
    '<g transform="translate(183 146)" opacity=".88"><g class="pw-assembly-aide"><ellipse cx="1" cy="19" rx="13" ry="3" fill="#0f0b1c" opacity=".5"/>' +
    '<g class="pw-aide-bob"><ellipse cx="0" cy="-29" rx="7" ry="9" fill="#bc8d78"/><path d="M-7-33q1-7 8-6 7 1 6 8-4-2-7-4-4 2-7 2" fill="#2c2136"/>' +
    '<path d="M-10 6v-16q0-11 10-11 11 0 11 11V6z" fill="#544465"/><path d="M-10 6v-16q0-11 10-11v27z" fill="#fff" opacity=".08"/>' +
    '<path d="M1-9l11 5 11-6" stroke="#716581" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="m15-14 11 1 1 8-12-1z" fill="#d8bca1"/>' +
    '<path class="pw-leg pw-leg-l" d="M-4 5l-2 13" stroke="#4a3d5c" stroke-width="4.5" stroke-linecap="round"/>' +
    '<path class="pw-leg pw-leg-r" d="M7 5l3 13" stroke="#5d4e72" stroke-width="4.5" stroke-linecap="round"/></g></g></g>' +
    delegate(353,116,'#555477','#cd9b80','#483143',1,'d1','h1','e1','a1') +
    delegate(442,109,'#505f72','#9a674d','#252333',1,'d2','h2','e2','a2') +
    delegate(552,109,'#7f5364','#d7a383','#3c273a',-1,'d3','h3','e3','a3') +
    delegate(262,124,'#6e5a4a','#b98a6e','#241c2e',1,'d2','h2','e2','a2') +
    delegate(647,116,'#4d6473','#ae7962','#352739',-1,'d4','h4','e4','a4') +
    delegate(738,124,'#5a4a66','#8a5f47','#1e1828',-1,'d3','h3','e3','a3') + '</g>' +
    '<ellipse cx="500" cy="196" rx="238" ry="15" fill="#0d0a1a" opacity=".55" filter="url(#pwa-soft)"/>' +
    '<path d="M279 152h442l-15 26q-108 17-206 17t-206-17z" fill="url(#pwa-skirt)" stroke="#664b60" stroke-width="2"/>' +
    '<ellipse cx="500" cy="150" rx="223" ry="24" fill="url(#pwa-table)" stroke="#c5987d" stroke-width="1.7"/>' +
    '<g clip-path="url(#pwa-tableclip)"><rect class="pw-sheen" x="430" y="122" width="140" height="56" fill="url(#pwa-sheen)" opacity="0" transform="skewX(-18)"/></g>' +
    
    '<circle class="pw-debate-ring" cx="505" cy="142" r="12" fill="none" stroke="#efc78c" stroke-width="1" opacity="0"/>' +
    '<g><circle class="pw-vote-halo pw-halo-a" cx="345" cy="153" r="11" fill="url(#pwa-halo)"/><circle class="pw-vote-halo pw-halo-b" cx="417" cy="157" r="11" fill="url(#pwa-halo)"/><circle class="pw-vote-halo pw-halo-c" cx="581" cy="157" r="11" fill="url(#pwa-halo)"/><circle class="pw-vote-halo pw-halo-d" cx="655" cy="153" r="11" fill="url(#pwa-halo)"/></g>' +
    '<g fill="#a8efd3" stroke="#253a40" stroke-width="1"><circle class="pw-vote pw-vote-a" cx="345" cy="153" r="3.4"/><circle class="pw-vote pw-vote-b" cx="417" cy="157" r="3.4"/><circle class="pw-vote pw-vote-c" cx="581" cy="157" r="3.4"/><circle class="pw-vote pw-vote-d" cx="655" cy="153" r="3.4"/></g>' +
    '<ellipse class="pw-note-shadow" cx="489" cy="153" rx="15" ry="2.6" fill="#2a1a26" opacity=".34"/>' +
    '<g class="pw-assembly-note"><path d="m477 145 23-3 11 6-25 4z" fill="#f1d3a6"/><path d="m477 145 23-3 4 2-24 3z" fill="#fff" opacity=".35"/><path d="m486 147 13-3" stroke="#9d735f" stroke-width="1"/></g>' +
    '<path d="m569 144 18-5 13 4-20 5zm-177-1 20-3 7 5-20 4z" fill="#dcc2a5" opacity=".87"/>' +
    '<path d="M500 156V145m0 0 7-4" stroke="#43313f" fill="none" stroke-width="2.5" stroke-linecap="round"/>' +
    '<g stroke="#7c563f" stroke-opacity=".35" fill="none"><path d="M300 146q200-13 400 0M292 154q208-12 416 0M330 139q170-9 340 0"/></g>' +'<g>' + [345,442,552,647].map(x=>'<g transform="translate('+x+' 0)"><path d="M-13 163h26l-3-7h-20z" fill="#3a2c46" stroke="#c9a86a" stroke-width=".8"/><path d="M-8 160h16" stroke="#e8d9b8" stroke-width="1.4" opacity=".8"/></g>').join('') + '</g>' +'<g stroke="#33263e" fill="none" stroke-width="2" stroke-linecap="round">' + [372,468,528,622].map(x=>'<path d="M'+x+' 158q2-13 9-19"/>').join('') + '</g>' +'<g fill="#241b30">' + [381,477,537,631].map(x=>'<ellipse cx="'+x+'" cy="138" rx="3.4" ry="4.6" transform="rotate(24 '+x+' 138)"/>').join('') + '</g>' +'<circle class="pw-mic-dot" cx="381" cy="136" r="1.3" fill="#ff7a6b"/><circle class="pw-mic-dot md2" cx="537" cy="136" r="1.3" fill="#ff7a6b"/>' +'<g>' + [402,596].map(x=>'<g transform="translate('+x+' 146)"><path d="M-4 0h8l-1.2 10h-5.6z" fill="#cfe4ea" fill-opacity=".34" stroke="#eaf6fa" stroke-opacity=".65"/><path d="M-3.4 4h6.8" stroke="#a8c8d8" stroke-opacity=".7"/><path class="pw-glass-shine" d="M-2 1l1 8" stroke="#fff" stroke-width="1.2"/></g>').join('') + '</g>' +'<g class="pw-paper-edge"><path d="m612 150 24-4 10 5-25 5z" fill="#efe0c4"/><path d="m617 151 16-3" stroke="#9d735f"/></g>' +'<path d="m330 152 22-3 9 5-23 4z" fill="#e6d2b2" opacity=".9"/><path d="m486 160 26 2" stroke="#3a4a7a" stroke-width="2" stroke-linecap="round"/>' +
    '<g transform="translate(500 128)"><path d="M-7 16h14M0 8v8" stroke="#8a6a4a" stroke-width="2.4"/><circle r="11" fill="#3e6a8f" stroke="#d9c49a" stroke-width="1.2"/><g class="pw-globe-spin"><path d="M-11 0h22M0-11q6 11 0 22M0-11q-6 11 0 22" fill="none" stroke="#bcd6e8" stroke-width=".9" opacity=".8"/></g><path d="M-7-6q5-3 8 1t-2 6-7-2zM3 3q6-1 7 4t-6 3z" fill="#5c8a5a" opacity=".9"/></g>' +
    '<g transform="translate(318 140)"><rect x="-14" y="4" width="28" height="5" fill="#6e4354"/><rect x="-12" y="-1" width="24" height="5" fill="#4d6473"/><rect x="-10" y="-6" width="20" height="5" fill="#7a6a3e"/><path d="M-14 6.5h28M-12 1.5h24" stroke="#e8dcc8" stroke-width="1"/></g>' +
    '<g transform="translate(682 140)"><rect x="-14" y="4" width="28" height="5" fill="#3e5c50"/><rect x="-12" y="-1" width="24" height="5" fill="#8c5a6b"/><rect x="-10" y="-6" width="20" height="5" fill="#555477"/><path d="M-14 6.5h28M-12 1.5h24" stroke="#e8dcc8" stroke-width="1"/></g>' +
    '<g opacity=".95"><path d="m430 158 26-3 8 5-27 4z" fill="#efe0c4"/><path d="m436 159 16-2M438 162l13-2" stroke="#9d735f"/><path d="m540 158 26-3 8 5-27 4z" fill="#e6d2b2"/><path d="m546 159 16-2" stroke="#9d735f"/></g>' +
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
