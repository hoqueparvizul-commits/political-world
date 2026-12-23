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
  // Existing video IDs mapped only to concepts actually supported by their catalogue
  // titles and provider metadata. Broad catalogue groups are not relevance signals.
  // Unmapped recordings remain available in the unscoped library, not a semester.
  const videoRules={
    'qz2-X1LrOPg':{terms:['democracy','democratization','democratisation','democratic transitions']},
    'crBi4dPUFQc':{terms:['liberalism','liberal tradition','liberal and marxist traditions','liberal political theory']},
    'PeoEfYtz1Ws':{terms:['identity politics','politics of identity','identity and politics']},
    'cX7mAZJRrpE':{terms:['machiavelli','machiavellianism']},
    '3imIf8NAcWQ':{terms:['karl marx','marx','marxism','marxist tradition','marxist traditions','historical materialism']},
    '1mVuM6OeT7w':{terms:['feminism','feminisms','feminist theory','feminist critiques','feminist critique','feminist perspectives','feminist approaches','feminist political theory','gendered citizenship']},
    'A0z7Vs1tnZs':{terms:['politics of recognition','political recognition','recognition and identity','recognition and redistribution']},
    'z_qBal5qwAY':{terms:['cosmopolitanism','cosmopolitan political theory','cosmopolitan citizenship']},
    'P-Ibq-9wulQ':{terms:['anarchism','anarchist tradition','anarchist traditions']},
    'nxmWfbXS4Pw':{terms:['tagore','rabindranath tagore']},
    'eP-mv5IjFzY':{terms:['gandhi','gandhian nonviolence','nonviolent movements','non violence','nonviolence','non violent resistance']},
    'J0gosGXSgsI':{terms:['federalism','federal system','federal government'],region:'us'},
    '0bf3CwYCxXw':{terms:['separation of powers','checks and balances'],region:'us'},
    'mWYFwl93uCM':{terms:['judicial review'],region:'us'},
    'VEmOUHxessE':{terms:['political parties','party system','party systems'],region:'us'},
    'I8EQAnKntLs':{terms:['bureaucracy','bureaucratic institutions'],region:'us'},
    '12MCVhfo4j4':{terms:['bureaucratic accountability','bureaucratic oversight','controlling bureaucracies'],region:'us'},
    'mlxLX8Fto_A':{terms:['social policy','welfare policy'],region:'us'},
    'o8etWR7X-RQ':{terms:['united nations','un system','un']},
    'd-3LOphey1g':{terms:['un general assembly','united nations general assembly','general assembly']},
    'y9HjvHZfCUI':{terms:['cold war','post cold war']},
    'T_sGTspaF4Y':{terms:['decolonization','decolonisation','nationalism','nationalist movements','anti colonial movements']},
    'RzHbL0ByeLY':{terms:['colonialism','colonial rule','colonial state','colonial domination']},
    'X2ZIDALAkXo':{terms:['capitalism','communism','capitalist transformation','capitalist economy','political economy']},
    'QwhK-iEyXYA':{terms:['research design','data collection','social science research methods','research methodology','research methods']},
    'Rf-fIpB4D50':{terms:['survey research','survey methods','surveys','sampling methods','sampling','questionnaire design']},
    'GtV-VYdNt_g':{terms:['correlation','causation','causal inference']},
    'kkBDa-ICvyY':{terms:['controlled experiments','experimental research','experimental design']},
    '2K9GsKHczZs':{terms:['constitution of india','indian constitution','making of the constitution','constituent assembly','constitution making'],region:'india'},
    '7oJr6esvNh4':{terms:['fundamental rights'],region:'india'},
    'MXPJdjyyl6k':{terms:['election commission','election commissions'],region:'india'},
    'aNcYFjB40qQ':{terms:['panchayati raj','panchayats','panchayat'],region:'india'},
    'ullrdRP0JMI':{terms:['ambedkar','b r ambedkar'],region:'india'},
    'DUpNzdOtPsM':{terms:['brics'],region:'india'},
    '_URf07Rb_EU':{terms:['art and politics','political art','aesthetics and politics']},
    't44-uHyzvCw':{terms:['utopia','utopian thought','utopianism']},
    'rbSqLQmT2gc':{terms:['philosophy of punishment','theories of punishment','prison abolition']},
    'VNbpj4rs3Hw':{terms:['just war theory','just war','ethics of war']},
    's_iwrt7D5OA':{terms:['globalization','globalisation']},
    'dnV_MTFEGIY':{terms:['atlantic slave trade','transatlantic slavery','slave trade']},
    '1wo2TLlMhiw':{terms:['israel palestine','israeli palestinian conflict','palestine conflict','israel and palestine']},
    'Im3GkAYUivE':{terms:['big data']},
    'vku2Bw7Vkfs':{terms:['big data']},
    'vBzEGSm23y8':{terms:['replication crisis','reproducibility of research','replication studies']},
    'Gx0fAjNHb1M':{terms:['p hacking','selective reporting','publication bias']},
    'CquRz_cceH8':{terms:['theories of gender','gender theories','sex and gender','gender socialization','gender socialisation']},
    '7myLgdZhzjo':{terms:['race and ethnicity','racial and ethnic inequalities','racial and ethnic inequality']},
    'b350ljkYWrU':{terms:['global stratification','global inequality','dependency theory']},
    '6rts_PWIVTU':{terms:['global poverty','global stratification','global inequalities']},
    '0a21mndoORE':{terms:['social class','class inequality','class relations']},
    'SlkIKCMt-Fs':{terms:['social stratification','class stratification']},
    '7Qtr_vA3Prw':{terms:['taxation','tax policy','tax systems']},
    'mWwXmH-n5Bo':{terms:['labour markets','labor markets','minimum wage']},
    '13JOGWzY8kE':{terms:['market failure','market failures','market regulation subsidies']},
    '0xMCWr0O3Hs':{terms:['income inequality','wealth inequality','income and wealth inequality']},
    '9MpVjxxpExM':{terms:['globalization and trade','globalisation and trade','trade and poverty','globalization and poverty','globalisation and poverty']},
    'tZvjh1dxz08':{terms:['economic schools of thought','schools of economic thought']},
    'otmgFQHbaDo':{terms:['fiscal policy','fiscal stimulus']},
    'T_vLXgj2pvo':{terms:['geopolitics','political geography']},
    'xDi-Lo0xOr8':{terms:['political geography','cartography and power']},
    'tMwFNMfjFuU':{terms:['climate change','climate politics','climate justice','climate equity']},
    'OfJ8Wzanhr4':{terms:['fall of communism','collapse of communism','disintegration of the ussr','soviet collapse']},
    'FlMKqRCNX9c':{terms:['decolonization','decolonisation']},
    '-rkIqtV07HE':{terms:['post war rebuilding','postwar reconstruction','cold war']},
    'NnoFj2cMRLY':{terms:['enlightenment','age of enlightenment']},
    'YYPAFqQgbqE':{terms:['absolute monarchy','absolutism']},
    'H0CTHVCkm90':{terms:['justice','theories of justice','distributive justice']},
    'RsldtV4jWA0':{terms:['discrimination','racial discrimination','gender discrimination']}
  };
  const normalizeVideoText=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function containsVideoTerm(text,term){
    return (' '+normalizeVideoText(text)+' ').includes(' '+normalizeVideoText(term)+' ');
  }
  function videoRegionMatches(region,contextText){
    if(region==='india')return /\b(?:india|indian)\b/i.test(contextText);
    if(region==='us')return /\b(?:United States|American)\b/i.test(contextText)||/\b(?:U\.S\.?A?\.?|USA|US)\b/.test(contextText);
    return true;
  }
  function matchVideoSemester(ep,context,semester){
    if(context.id==='gu')return Array.isArray(ep.semesters)&&ep.semesters.includes(semester)?{curated:true}:null;
    const rule=videoRules[ep.id],selected=context.semesters?.find(s=>s.number===semester);
    if(!rule||!selected)return null;
    for(const paper of selected.papers){
      for(const unit of paper.units){
        const regionText=[paper.title,unit.title,...unit.topics].join(' ');
        if(!videoRegionMatches(rule.region,regionText))continue;
        // Prefer an actual indexed topic over an aggregate unit or paper title.
        for(const topic of [...unit.topics,unit.title]){
          if(rule.terms.some(term=>containsVideoTerm(topic,term)))return {paper:paper.title,topic};
        }
      }
      if(videoRegionMatches(rule.region,paper.title)&&rule.terms.some(term=>containsVideoTerm(paper.title,term)))return {paper:paper.title,topic:paper.title};
    }
    return null;
  }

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
  .pw-sem-video-slot{display:flex;align-items:center;margin:.2rem 0 .65rem}
  .pw-sem-video-row{display:inline-flex;align-items:center;gap:.42rem;min-height:44px;font-size:.84rem;max-width:100%}
  .pw-reel-dialog[data-scope=semester] .pw-catalog-controls{grid-template-columns:1fr}
  @media(max-width:550px){.pw-catalog-controls{grid-template-columns:1fr}}
  .pw-episode-count{margin:.55rem 0;color:#c8d7e4;font-size:.9rem}
  .pw-episode-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.48rem;margin:.72rem 0}
  .pw-episode-list button{text-align:left;background:#162333;cursor:pointer}
  .pw-episode-list span{display:block;color:#b8c6d6;font-size:.8rem}
  .pw-episode-links{display:flex;flex-wrap:wrap;gap:.48rem}
  .pw-reel-dialog small{display:block;margin:.75rem 0;color:#b8c6d6}
  .pw-reel-dialog a{display:inline-flex;align-items:center}
  @media(max-width:620px){.pw-desk-reel-preview{right:0;width:62%;object-position:center 72%}.pw-reel-topic{top:51%}}
  /* The video dialog is the only affected view; never alter homepage or film preview. */
  .pw-reel-dialog{max-height:92vh;max-height:92dvh}
  .pw-reel-top{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:.6rem}
  .pw-reel-top h2{line-height:1.25;overflow-wrap:anywhere}
  .pw-reel-top [data-close]{min-width:58px}
  .pw-reel-dialog [data-lesson-panel]>small{font-size:.88rem;line-height:1.55}
  .pw-catalog-controls{grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;align-items:end}
  .pw-catalog-controls label{font-size:.9rem}
  .pw-reel-dialog[data-scope=semester] .pw-catalog-controls{grid-template-columns:minmax(0,1fr) auto}
  .pw-reel-dialog [data-clear-search]:disabled{opacity:.45;cursor:default}
  .pw-episode-count{font-size:.9rem;line-height:1.45;margin:.7rem 0 .35rem}
  .pw-episode-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem}
  .pw-episode-list button{display:flex;flex-direction:column;gap:.32rem;align-items:flex-start;min-width:0;padding:.75rem .85rem;overflow-wrap:anywhere}
  .pw-episode-list button strong{font-size:1rem;line-height:1.35;font-weight:700;color:#f4f7fa}
  .pw-episode-list button span{font-size:.84rem;line-height:1.45}
  .pw-episode-list .pw-video-match{border-top:1px solid #4d6075;padding-top:.3rem;color:#d6e0eb;font-size:.78rem}
  .pw-episode-list .pw-video-watch-label{margin-top:auto;font-size:.85rem;font-weight:700;color:#bfe8ff}
  .pw-episode-list button:hover{border-color:#84ddf8}
  .pw-video-empty{border:1px solid #4d6075;border-radius:12px;padding:.8rem;margin:.65rem 0;line-height:1.5}
  .pw-video-empty p{margin:0 0 .55rem}
  @media(max-width:620px){.pw-episode-list{grid-template-columns:1fr}.pw-catalog-controls,.pw-reel-dialog[data-scope=semester] .pw-catalog-controls{grid-template-columns:minmax(0,1fr)}.pw-catalog-controls [data-clear-search]{justify-self:start}}

  /* Compact lesson catalogue only; the original Study Desk film stays unchanged. */
  .pw-reel-dialog[data-catalog]{background:var(--pw-panel,#101724);border-color:var(--pw-stroke,#416176);color:var(--pw-ink,#f4f7fa)}
  .pw-reel-dialog[data-catalog] button,.pw-reel-dialog[data-catalog] a{color:var(--pw-ink,#eaf6ff);border-color:var(--pw-stroke,#4d6075)}
  .pw-reel-dialog[data-catalog] button:focus-visible{outline-color:var(--pw-accent,#83dcfb)}
  .pw-reel-dialog[data-catalog] button:is([aria-current],[aria-pressed=true]){color:var(--pw-accent,#bfe8ff);border-color:var(--pw-accent,#84ddf8);background:var(--pw-accent-soft,#23475c)}
  .pw-reel-dialog[data-catalog] [data-lesson-panel]>small,.pw-reel-dialog[data-catalog] .pw-episode-count,.pw-reel-dialog[data-catalog] .pw-catalog-controls label{color:var(--pw-secondary,#d6e0eb)}
  .pw-reel-dialog[data-catalog] .pw-catalog-controls{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:.5rem;align-items:end;margin:.45rem 0 .3rem}
  .pw-reel-dialog[data-catalog][data-scope=semester] .pw-catalog-controls{grid-template-columns:minmax(0,1fr)}
  .pw-reel-dialog[data-catalog] .pw-catalog-controls :is(input,select){color:var(--pw-ink,#fff);background:var(--pw-canvas,#162333);border-color:var(--pw-stroke,#4d6075)}
  .pw-video-search-field{min-width:0;display:grid;gap:.28rem}
  .pw-video-search-row{display:flex;align-items:center;gap:.32rem;min-width:0}
  .pw-video-search-row input{flex:1 1 auto;min-width:0;width:0}
  .pw-video-search-row [data-clear-search]{flex:0 0 auto;min-height:44px;font-size:.85rem;padding-inline:.7rem}
  .pw-reel-dialog[data-catalog] .pw-episode-list button,.pw-reel-dialog[data-catalog] .pw-video-empty{background:var(--pw-canvas,#162333);border-color:var(--pw-stroke,#4d6075)}
  .pw-reel-dialog[data-catalog] .pw-episode-list button strong{color:var(--pw-ink,#f4f7fa)}
  .pw-reel-dialog[data-catalog] .pw-episode-list button span{color:var(--pw-secondary,#b8c6d6)}
  .pw-reel-dialog[data-catalog] .pw-episode-list .pw-video-match{color:var(--pw-secondary,#d6e0eb);border-color:var(--pw-stroke,#4d6075)}
  .pw-reel-dialog[data-catalog] .pw-episode-list .pw-video-watch-label{color:var(--pw-accent,#bfe8ff)}
  .pw-reel-dialog[data-catalog] .pw-episode-list button:hover{border-color:var(--pw-accent,#84ddf8)}
  .pw-reel-dialog[data-catalog] [data-sem-note]{margin:.32rem 0 .4rem;line-height:1.45}
  .pw-reel-dialog[data-catalog] .pw-episode-count{margin:.34rem 0 .3rem;font-weight:650}
  .pw-reel-dialog[data-catalog] .pw-episode-list{margin:.35rem 0}
  @media(max-width:620px){
    .pw-reel-dialog[data-catalog]{width:calc(100vw - 14px);max-width:calc(100vw - 14px);padding:.65rem .7rem;border-radius:15px}
    .pw-reel-dialog[data-catalog] .pw-reel-top h2{font-size:1.12rem;line-height:1.25}
    .pw-reel-dialog[data-catalog] .pw-reel-top [data-close]{min-width:50px}
    .pw-reel-dialog[data-catalog] .pw-reel-modes,.pw-reel-dialog[data-catalog] .pw-browse-modes{margin:.4rem 0}
    .pw-reel-dialog[data-catalog] .pw-catalog-controls{grid-template-columns:minmax(0,1fr);margin:.35rem 0 .25rem;gap:.35rem}
    .pw-reel-dialog[data-catalog] [data-sem-note]{font-size:.82rem;line-height:1.4}
    .pw-reel-dialog[data-catalog] .pw-episode-count{font-size:.87rem}
  }

  `;
  document.head.append(css);
  let player;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mounted = new WeakSet();
  function openPlayer(trigger,startInLibrary=false,lockedSemester=0) {
    if (player?.open) return;
    const initialContext=window.PWGetStudyVideoContext?.();
    const context=initialContext?.id?initialContext:{id:'gu',name:'Gauhati University (GU)',short:'GU',semesters:Array.from({length:8},(_,i)=>({number:i+1,papers:[]}))};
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
      '<section data-lesson-panel aria-label="Political Science Video Library" hidden><small data-library-intro>Choose a video to stream.</small><div class="pw-browse-modes" role="group" aria-label="Browse videos"><button type="button" data-topic-browse aria-pressed="true">By topic</button><button type="button" data-sem-browse aria-pressed="false">By semester</button></div><div class="pw-catalog-controls"><label><span data-filter-label>Topic</span><select aria-label="Topic"></select></label><div class="pw-video-search-field"><label for="pwVideoSearch" class="sr-only">Search videos</label><div class="pw-video-search-row"><input id="pwVideoSearch" type="search" placeholder="Search videos" maxlength="120" autocomplete="off"><button type="button" data-clear-search aria-label="Clear search" hidden>Clear</button></div></div></div><small data-sem-note hidden></small><p class="pw-episode-count" role="status"></p><button type="button" data-episode-back hidden>← Back to videos</button><div class="pw-episode-screen"></div><div class="pw-episode-links" hidden></div><div class="pw-episode-list"></div><div class="pw-video-empty" hidden><p></p><button type="button" data-show-all-videos hidden>Browse all videos</button></div><div class="pw-catalog-pagination"><button type="button" data-prev>Previous</button><span data-page></span><button type="button" data-next>Next</button></div></section>';
    if(lockedSemester){
      dialog.dataset.scope='semester';
      dialog.querySelector('#pw-reel-title').textContent=context.name+' · Semester '+lockedSemester+' videos';
      dialog.querySelector('.pw-reel-modes').hidden=true;
      dialog.querySelector('.pw-browse-modes').hidden=true;
      dialog.querySelector('.pw-catalog-controls label').hidden=true;
      dialog.querySelector('[data-sem-note]').hidden=false;
      dialog.querySelector('[data-library-intro]').hidden=true;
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
    let returnScroll=0, returnButton=null, returnVideoIndex=null, refreshAfterPlayback=false;
    const previous=()=>{
      dialog.removeAttribute('data-watching');
      episodeBack.hidden=true;
      screen.replaceChildren();links.replaceChildren();links.hidden=true;
      for (const button of list.children)button.removeAttribute('aria-current');
    };
    function returnToVideos(){
      let focusTarget=returnButton;
      previous();
      if(refreshAfterPlayback){
        refreshAfterPlayback=false;rebuildOptions();display(false);
        focusTarget=list.querySelector('[data-video-index="'+returnVideoIndex+'"]')||focusTarget;
      }
      dialog.scrollTop=returnScroll;
      if(focusTarget?.isConnected)focusTarget.focus({preventScroll:true});
      else search.focus({preventScroll:true});
    }
    episodeBack.onclick=returnToVideos;
    dialog.addEventListener('cancel',e=>{
      if(dialog.hasAttribute('data-watching')){e.preventDefault();returnToVideos();}
    });
    function showLessons(show){
      dialog.toggleAttribute('data-catalog',show);
      reelPanel.hidden=show;lessonPanel.hidden=!show;
      lessonMode.setAttribute('aria-pressed',String(show));
      reelMode.setAttribute('aria-pressed',String(!show));
      if(show){
        vid.pause();
        if(!expanded&&!requested){
          requested=true;
          count.textContent='Loading the expanded catalogue…';
          loadCatalog().then(extra=>{if(!Array.isArray(extra))throw Error('Invalid video catalogue');episodes=baseEpisodes.concat(extra);expanded=true;requested=false;if(dialog.isConnected){if(dialog.hasAttribute('data-watching'))refreshAfterPlayback=true;else{rebuildOptions();display(false);}}}).catch(()=>{requested=false;if(dialog.isConnected)count.textContent='Showing the core collection. Reopen the library to retry the expanded catalogue.';});
        }
      }else{previous();if(!vid.hasAttribute('src'))vid.src=reel;vid.play().catch(()=>{});}
    }
    function playLesson(i){
      const ep=episodes[i];
      previous();
      returnScroll=dialog.scrollTop;
      returnVideoIndex=i;returnButton=list.querySelector('[data-video-index="'+i+'"]');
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
    const clearSearch=dialog.querySelector('[data-clear-search]');
    const noVideos=dialog.querySelector('.pw-video-empty');
    const allVideos=noVideos.querySelector('[data-show-all-videos]');
    const semNote=dialog.querySelector('[data-sem-note]');
    let browse=lockedSemester?'sem':'topic',page=0;
    const perPage=12;
    function rebuildOptions(){
      const prior=filter.value;
      filter.replaceChildren();
      const add=(key,label)=>{const o=document.createElement('option');o.value=key;o.textContent=label;filter.append(o);};
      if(browse==='sem'){
        const labels=['Theory & Panchayati Raj','Indian government, rights & elections','Public administration, Constitution & IR','Political theory, Indian politics & public policy','Indian thought, comparative politics, UN & environment','Feminism, rights, comparative politics & foreign policy','Contemporary theory, institutions & research','Political thought, IR, federalism & methods'];
        context.semesters.forEach(s=>add(String(s.number),'Semester '+s.number+(context.id==='gu'&&labels[s.number-1]?' · '+labels[s.number-1]:'')));
      }else{
        add('','All topics');
        [...new Set(episodes.map(e=>e.group))].sort().forEach(g=>add(g,g));
      }
      if(browse==='sem'&&lockedSemester)filter.value=String(lockedSemester);
      else if([...filter.options].some(o=>o.value===prior))filter.value=prior;
      filter.setAttribute('aria-label',browse==='sem'?context.short+' semester':'Topic');
    }
    function display(clear=true){
      if(clear)previous();
      list.replaceChildren();
      const semester=lockedSemester||Number(filter.value);
      const words=normalizeVideoText(search.value).split(' ').filter(Boolean);
      const scoped=episodes.map((ep,i)=>({ep,i,match:browse==='sem'?matchVideoSemester(ep,context,semester):null})).filter(({ep,match})=>browse==='sem'?!!match:(!filter.value||ep.group===filter.value));
      const matches=scoped.filter(({ep,match})=>words.every(w=>normalizeVideoText([ep.title,ep.group,ep.publisher,match?.paper,match?.topic].filter(Boolean).join(' ')).includes(w)));
      const pages=Math.max(1,Math.ceil(matches.length/perPage));page=Math.max(0,Math.min(page,pages-1));
      matches.slice(page*perPage,(page+1)*perPage).forEach(({ep,i,match})=>{
        const b=document.createElement('button'),title=document.createElement('strong'),meta=document.createElement('span'),watch=document.createElement('span');
        b.type='button';b.dataset.videoIndex=String(i);b.dataset.videoId=ep.id;
        title.textContent=ep.title;
        const time=ep.duration?' · '+Math.floor(ep.duration/60)+':'+String(ep.duration%60).padStart(2,'0'):'';
        meta.textContent=ep.group+' · '+ep.publisher+time;
        b.append(title,meta);
        if(match&&!match.curated){
          const evidence=document.createElement('span');evidence.className='pw-video-match';
          evidence.textContent='Related course: '+match.paper+(match.topic!==match.paper?' · '+match.topic:'');
          b.append(evidence);
        }
        watch.className='pw-video-watch-label';watch.textContent='▶ Watch video';watch.setAttribute('aria-hidden','true');b.append(watch);
        b.onclick=()=>playLesson(i);list.append(b);
      });
      pagination.hidden=pages===1;
      previousPage.disabled=page===0;nextPage.disabled=page>=pages-1;
      dialog.querySelector('[data-page]').textContent='Page '+(page+1)+' of '+pages;
      count.textContent=matches.length+' '+(browse==='sem'?'matched ':'')+(matches.length===1?'video':'videos')+(browse==='sem'&&!lockedSemester?' · '+context.short+' · Semester '+semester:'');
      clearSearch.hidden=!search.value;clearSearch.disabled=!search.value;
      semNote.textContent=context.id==='gu'?'Matched to GU syllabus themes. Supplementary, not official or complete coverage.':'Matched to this university’s indexed syllabus. Supplementary, not official or complete coverage.';
      noVideos.hidden=matches.length!==0;
      allVideos.hidden=browse!=='sem'||scoped.length!==0;
      if(!matches.length)noVideos.querySelector('p').textContent=browse==='sem'&&!scoped.length?'No reliably matched videos for this semester yet. Browse the general video collection instead.':'No videos match this search or filter. Try a shorter search or clear it.';
    }
    function setBrowse(which){
      browse=which;page=0;search.value='';
      topicMode.setAttribute('aria-pressed',String(which==='topic'));
      semMode.setAttribute('aria-pressed',String(which==='sem'));
      dialog.querySelector('[data-filter-label]').textContent=which==='sem'?context.short+' semester':'Topic';
      dialog.querySelector('[data-sem-note]').hidden=which!=='sem';
      dialog.querySelector('[data-library-intro]').hidden=which==='sem';
      rebuildOptions();display();
    }
    topicMode.onclick=()=>setBrowse('topic');semMode.onclick=()=>setBrowse('sem');
    filter.onchange=()=>{page=0;display();};
    search.oninput=()=>{page=0;display();};
    clearSearch.onclick=()=>{search.value='';page=0;display();search.focus();};
    allVideos.onclick=()=>{
      lockedSemester=0;delete dialog.dataset.scope;
      dialog.querySelector('#pw-reel-title').textContent='Video library · All videos';
      modes.hidden=false;dialog.querySelector('.pw-browse-modes').hidden=false;
      dialog.querySelector('.pw-catalog-controls label').hidden=false;
      search.placeholder='Search videos';
      setBrowse('topic');search.focus();
    };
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
    if(startInLibrary&&!lockedSemester)dialog.querySelector('#pw-reel-title').textContent='Video library · All videos';
    if(startInLibrary)showLessons(true);
    else{vid.src=reel;vid.play().catch(()=>{});}
  }
  window.PWOpenStudyVideoLibrary=(trigger,semester=0)=>openPlayer(trigger,true,semester);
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
    if(changes.some(c=>(c.type==='attributes'&&c.target.matches('[data-select-sem]'))||Array.from(c.addedNodes).some(n=>n.nodeType===1)))mount();
  });
  function resync(){document.querySelectorAll('.pw-desk-reel-preview').forEach(sync);}
  document.addEventListener('visibilitychange',resync);
  motion.addEventListener('change',resync);
  dom.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']});
  mount();
})();
