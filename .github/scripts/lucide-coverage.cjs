/* Political World's generated Lucide 0.460.0 subset. ISC license unchanged.
 * Normal CI: node .github/scripts/lucide-coverage.cjs
 * Rebuild from exact full upstream bundle, e.g.
 * git show c8d150ae014bfd8cea5acb3f8a67258c299fd05c:lucide-0.460.0.min.js > /tmp/lucide-full.js
 * node .github/scripts/lucide-coverage.cjs --build /tmp/lucide-full.js
 * If icon data changes, increment the lucide ?v= token in index.html and sw.js.
 */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.env.PW_APP_ROOT||process.cwd());
const target=path.join(root,'lucide-0.460.0.min.js');
const LEGACY_NAMES='arrow-left arrow-right award bell book-a book-open bookmark brain calendar-check calendar-days check-check check-circle-2 chevron-right chevrons-up-down clapperboard clipboard-check clipboard-list clock-3 compass copy files graduation-cap history home house library library-big list-checks moon pin play-circle printer refresh-cw search sliders-horizontal sun timer x'.split(' ');
const key=name=>name.replace(/(\w)(\w*)(_|-|\s*)/g,(_,first,rest)=>first.toUpperCase()+rest.toLowerCase());
function requiredNames(){
  const names=new Set(LEGACY_NAMES);
  for(const entry of fs.readdirSync(root,{withFileTypes:true})){
    if(!entry.isFile()||!(/\.(?:js|html)$/.test(entry.name))||entry.name.startsWith('lucide')||entry.name==='sw.js')continue;
    const code=fs.readFileSync(path.join(root,entry.name),'utf8');
    for(const m of code.matchAll(/data-lucide\s*=\s*(["'])(.*?)\1/g)){
      const name=m[2];
      if(/^[a-z0-9-]+$/.test(name)){names.add(name);continue;}
      if(entry.name==='app-core-v65.js'&&name==='\${icon}'){
        const dynamic=[...code.matchAll(/\['(?:quiz|pyqs|mock|writing|analytics)','[^']+','([a-z0-9-]+)'/g)].map(x=>x[1]);
        assert.equal(dynamic.length,5,'Practice tab dynamic icon mapping changed; update subset scanner.');
        dynamic.forEach(n=>names.add(n));continue;
      }
      throw new Error('Unknown dynamic data-lucide value '+name+' in '+entry.name+'. Add its explicit icon mapping before publishing.');
    }
    if(/\.setAttribute\(\s*['"]data-lucide['"]|\.dataset\.lucide\s*=/.test(code))throw new Error('New programmatic Lucide icon assignment in '+entry.name+'; add its explicit mapping to the coverage scanner.');
  }
  return [...names].sort();
}
function readExports(file){delete require.cache[require.resolve(file)];return require(file);}
function build(source,names){
  const fullPath=path.resolve(source),full=readExports(fullPath),text=fs.readFileSync(fullPath,'utf8');
  assert.ok(Object.keys(full.icons||{}).length>1000,'Build requires the original full Lucide 0.460.0 bundle.');
  assert.ok(text.includes('@license lucide v0.460.0 - ISC'),'Unexpected upstream version/license.');
  const prefixEnd=text.indexOf('},h={'),creatorStart=text.indexOf('const J$='),creatorEnd=text.indexOf('a.AArrowDown=');
  assert.ok(prefixEnd>0&&creatorStart>prefixEnd&&creatorEnd>creatorStart,'Upstream helper structure changed; inspect original bundle before rebuilding.');
  const definitions=[],aliases=new Map(),properties=[];
  for(const name of names){
    const exported=key(name),icon=full.icons[exported];
    assert.ok(icon,'Original Lucide does not contain '+name);
    if(!aliases.has(icon)){aliases.set(icon,definitions.length);definitions.push(icon);}
    properties.push(JSON.stringify(exported)+':V$PW['+aliases.get(icon)+']');
  }
  // Preserve the upstream DOM helpers/createIcons implementation verbatim.
  // Only the exported icon data is trimmed, with shared alias identity retained.
  const code=text.slice(0,prefixEnd+1)+';var V$PW='+JSON.stringify(definitions)+';var O$=Object.freeze({__proto__:null,'+properties.join(',')+'});'+text.slice(creatorStart,creatorEnd)+'Object.assign(a,O$,{createElement:G0,createIcons:J$,icons:O$})});\n';
  fs.writeFileSync(target,code);
  const subset=readExports(target);
  for(const name of names){const exported=key(name);assert.deepEqual(subset.icons[exported],full.icons[exported],'Exact upstream icon geometry: '+name);}
  assert.equal(subset.Home,subset.House,'Lucide Home/House alias remains the same original geometry.');
  console.log('Verified exact upstream geometry for '+names.length+' current/legacy icon names.');
}
class SvgNode{
  constructor(tag,attrs={}){this.tag=tag;this.values={...attrs};this.children=[];}
  get attributes(){return Object.entries(this.values).map(([name,value])=>({name,value}));}
  getAttribute(name){return Object.hasOwn(this.values,name)?this.values[name]:null;}
  setAttribute(name,value){this.values[name]=String(value);}
  appendChild(node){this.children.push(node);}
  get outerHTML(){return '<'+this.tag+'>';}
}
function renderCoverage(lib,names){
  const rendered=new Map(),inputs=names.map(name=>{
    const input=new SvgNode('i',{'data-lucide':name,class:'pw-smoke-icon','aria-hidden':'true'});
    input.parentNode={replaceChild(svg){rendered.set(name,svg);}};
    return input;
  });
  const old=new SvgNode('i',{'icon-name':'house'});
  old.parentNode={replaceChild(svg){rendered.set('legacy-attribute',svg);}};
  global.document={createElementNS:(ns,tag)=>new SvgNode(tag),querySelectorAll:selector=>selector==='[data-lucide]'?inputs:selector==='[icon-name]'?[old]:[]};
  const warn=console.warn;console.warn=()=>{};
  try{lib.createIcons({attrs:{width:19}});}finally{console.warn=warn;delete global.document;}
  for(const name of names){
    const svg=rendered.get(name);
    assert.ok(svg&&svg.tag==='svg'&&svg.children.length,'Rendered actual SVG for '+name);
    assert.equal(svg.getAttribute('width'),'19');
    assert.equal(svg.getAttribute('aria-hidden'),'true');
    assert.ok(svg.getAttribute('class').includes('lucide-'+name));
    const upstream=lib.icons[key(name)];
    assert.deepEqual(svg.children.map(c=>[c.tag,c.values]),upstream[2].map(([tag,attrs])=>[tag,Object.fromEntries(Object.entries(attrs).map(([k,v])=>[k,String(v)]))]),'SVG child geometry '+name);
  }
  assert.equal(rendered.get('legacy-attribute')?.tag,'svg','Legacy icon-name attribute remains supported.');
}
const names=requiredNames();
if(process.argv[2]==='--build'){assert.ok(process.argv[3],'Provide original full Lucide file path.');build(process.argv[3],names);}
const lib=readExports(target);
assert.equal(typeof lib.createIcons,'function');assert.equal(typeof lib.createElement,'function');
for(const name of names)assert.ok(lib.icons[key(name)],'Missing icon '+name+' in the runtime subset.');
assert.deepEqual(Object.keys(lib.icons).sort(),names.map(key).sort(),'Subset must cover current and required historical icons without unused payload.');
renderCoverage(lib,names);
console.log('PASS production icon references and actual SVG rendering: '+names.length+' icon names; '+fs.statSync(target).size+' bytes.');
