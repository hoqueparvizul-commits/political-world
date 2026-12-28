const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');const prior=fs.readFileSync(process.argv[2]||'/tmp/pw-muse-v172/auth/landing-check.js','utf8'),fixed=fs.readFileSync(path.join(__dirname,fs.existsSync(path.join(__dirname,'overlay/auth/landing-check.js'))?'overlay/auth/landing-check.js':'auth/landing-check.js'),'utf8');
function boot(code,{enrollment=false,known=false}={}){const nodes={},classes=new Set(),callbacks={},app={inert:false,setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}},head={append(){}},body={append(x){nodes[x.id]=x}},store=new Map();
 if(enrollment)store.set('pw_study_sync_active_v1','{"uid":"synthetic","scope":["progress"]}');
 if(known)store.set('political_world_welcome_seen_v1','yes');
 const c={document:{body,head,documentElement:{classList:{remove(k){classes.delete(k)},toggle(k,v){if(v)classes.add(k);else classes.delete(k)}}},createElement(){return{setAttribute(){},remove(){delete nodes[this.id]},querySelector(){return {}}}},getElementById(k){return k==='appRoot'?app:nodes[k]||null},addEventListener(k,f){callbacks[k]=f}},window:{},MutationObserver:class{observe(){}},localStorage:{getItem:k=>store.get(k)??null},imports:0};
 vm.createContext(c);vm.runInContext(code.replace(/import\('\.\/account\.mjs\?v=\d+'\)/g,'(imports++, Promise.resolve({startRequiredAccount(){}}))'),c);
 return{c,app,classes,store,nodes,callbacks};}
const old=boot(prior,{enrollment:true});old.callbacks.DOMContentLoaded();assert(!old.app.inert);
const guest=boot(fixed);guest.callbacks.DOMContentLoaded();assert(!guest.app.inert);assert(!guest.classes.has('pw-auth-locked'));assert(!guest.nodes.pwAccountLoading);assert.equal(guest.c.window.PWRequiresPrivateCheck(),false);
const privateCache=boot(fixed,{enrollment:true});assert(privateCache.app.inert);assert(privateCache.classes.has('pw-auth-locked'));privateCache.callbacks.DOMContentLoaded();assert(privateCache.app.inert);assert(privateCache.nodes.pwAccountLoading);
privateCache.c.window.PWPrivateCheckFailed();assert(privateCache.app.inert);assert.match(privateCache.nodes.pwAccountLoading.innerHTML,/Could not verify/);
privateCache.store.delete('pw_study_sync_active_v1');privateCache.c.window.PWSetAuthGate(false);assert(!privateCache.app.inert);assert(!privateCache.nodes.pwAccountLoading);
console.log('PASS actual v172 enrollment startup exposed; candidate only holds enrolled cache, no guest gate, failure remains hidden, restore releases it.');
