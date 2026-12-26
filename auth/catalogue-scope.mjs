import {topicKey} from './sync-model.mjs';
// Match only application-owned IDs. Unknown or historical unresolved rows stay on
// the local device and are NOT silently deleted or uploaded.
export function catalogueAllows(item){
 try{
  if(item.kind==='pref')return true;
  if(item.kind==='progress'||item.kind==='bookmark'){
   const m=item.key.match(/^(.*)-(\d+)$/);return !!(m&&pwReaderPaper(m[1])?.units[Number(m[2])]);
  }
  if(item.kind==='psir'){
   const m=item.key.match(/^(.*):(\d+)$/);return !!(m&&UPSC_PDF_BOOKS.find(b=>b.id===m[1])?.chapters[Number(m[2])]);
  }
  const loc=topicKey(item.key);if(!loc)return false;
  const paper=pwReaderPaper(loc.code),unit=paper?.units[loc.unitIdx];if(!unit||(paper.univId||'gu')!==loc.campus)return false;
  const docs=SEM7_P1_DOCS.filter(d=>(d.paperCode===loc.code||d.altPaperCodes?.includes(loc.code))&&d.unitIdx===loc.unitIdx);
  const planned=plannedGuTopics(paper,loc.unitIdx,docs.filter(d=>d.topicCode!=='PrimaryArchive'));
  if(planned){
    const entry=planned.entries.find(e=>e.title===loc.title);if(entry)return loc.resource<entry.resources.length;
    if(planned.extras.some(e=>e.title===loc.title))return loc.resource===0;
  }
  const dTitles=docs.flatMap(d=>[d.topicTitle,d.short,...d.sections.flatMap(sec=>[sec.title,sec.title.replace(/^\d+\.\s+/, ''),sec.title.replace(/^(?:Sec(?:tion)?\.?\s*)?\d+(?:\.\d+)*\s*[:–—-]\s*/i,'')])]);
  const known=[...dTitles,...(unit.topics||[]),...(unit.deepDive||[]).map(n=>n.heading),...PW_STUDY_BRIDGES.filter(n=>n.code===loc.code&&n.unit===loc.unitIdx+1).map(n=>n.title)];
  if(loc.resource>0){const matches=docs.filter(d=>(d.topicTitle||d.short)===loc.title);return matches.length>loc.resource;}
  return known.includes(loc.title)||(loc.title==='Extended unit handout'&&docs.some(d=>/^U\d+$/i.test(d.topicCode)))||(loc.title==='Unit overview'&&!!unit.overview);
 }catch{return false;}
}
