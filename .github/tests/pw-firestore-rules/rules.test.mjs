import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {doc,collection,collectionGroup,getDoc,getDocs,setDoc,updateDoc,deleteDoc,serverTimestamp,Timestamp,runTransaction} from 'firebase/firestore';

// Never run against a production project. No credentials/account or Firebase config.
const projectId='demo-political-world-rules';
assert.equal(process.env.FIRESTORE_EMULATOR_HOST,'127.0.0.1:8080','Only the local emulator is allowed');
const rules=fs.readFileSync(new URL('./firestore.rules',import.meta.url),'utf8');
assert.equal(createHash('sha256').update(rules).digest('hex'),'244e97187e0a31e6c910243cc8f2172ad411bfc587a72cd1187cb03b94fac7f3','Exact reviewed production rules');
const env=await initializeTestEnvironment({projectId,firestore:{host:'127.0.0.1',port:8080,rules}});
const hash=(kind,key)=>createHash('sha256').update(JSON.stringify([kind,key])).digest('hex');
const ownerUid='synthetic-pw-a',otherUid='synthetic-pw-b';
const token=(provider='google.com',verified=true)=>({email:'example@example.invalid',email_verified:verified,firebase:{sign_in_provider:provider}});
const alice=env.authenticatedContext(ownerUid,token()).firestore();
const bob=env.authenticatedContext(otherUid,token()).firestore();
const anon=env.unauthenticatedContext().firestore();
const unverified=env.authenticatedContext(ownerUid,token('google.com',false)).firestore();
const password=env.authenticatedContext(ownerUid,token('password',true)).firestore();
const ref=(db,uid,kind,key,id=hash(kind,key))=>doc(db,'politicalWorldUsers',uid,'studyItems',id);
const col=(db,uid)=>collection(db,'politicalWorldUsers',uid,'studyItems');
const record=(kind,key,value=true,revision=1,deleted=false)=>({schema:1,kind,key,value,deleted,revision,updatedAt:serverTimestamp()});
let passed=0;
async function allowed(label,task){await assertSucceeds(task);passed++;console.log('ALLOW',label);}
async function denied(label,task){const e=await assertFails(task);assert.equal(e.code,'permission-denied',label);passed++;console.log('DENY',label);}
try{
 const key='POL010104-0',kind='progress',a=ref(alice,ownerUid,kind,key),b=ref(bob,otherUid,kind,key);
 await allowed('verified Google owner valid create with server timestamp',setDoc(a,record(kind,key)));
 let data=(await getDoc(a)).data();assert.equal(data.revision,1);assert(data.updatedAt instanceof Timestamp);assert.equal(data.deleted,false);
 await allowed('same owner read',getDoc(a));
 await allowed('same owner list',getDocs(col(alice,ownerUid)));
 await denied('unauthenticated read',getDoc(ref(anon,ownerUid,kind,key)));
 await denied('unauthenticated create',setDoc(ref(anon,ownerUid,kind,'POL010104-1'),record(kind,'POL010104-1')));
 await denied('unverified Google read',getDoc(ref(unverified,ownerUid,kind,key)));
 await denied('unverified Google create',setDoc(ref(unverified,ownerUid,kind,'POL010104-1'),record(kind,'POL010104-1')));
 await denied('password provider read',getDoc(ref(password,ownerUid,kind,key)));
 await denied('password provider create',setDoc(ref(password,ownerUid,kind,'POL010104-1'),record(kind,'POL010104-1')));
 await denied('another UID read',getDoc(ref(bob,ownerUid,kind,key)));
 await denied('another UID list',getDocs(col(bob,ownerUid)));
 await denied('another UID create',setDoc(ref(bob,ownerUid,kind,'POL010104-1'),record(kind,'POL010104-1')));
 await denied('another UID update',setDoc(ref(bob,ownerUid,kind,key),record(kind,key,true,2,true)));
 await allowed('different account independently creates same study ID',setDoc(b,record(kind,key)));
 await allowed('different account independently reads same study ID',getDoc(b));
 await denied('owner cannot read other account matching hash',getDoc(ref(alice,otherUid,kind,key)));
 await denied('owner cannot list parent user collection',getDocs(collection(alice,'politicalWorldUsers')));
 await denied('owner cannot read parent account document',getDoc(doc(alice,'politicalWorldUsers',ownerUid)));
 await denied('collection-group cross-account query',getDocs(collectionGroup(alice,'studyItems')));
 await denied('unrelated College Buddy namespace',setDoc(doc(alice,'collegeBuddyUsers',ownerUid),{test:true}));
 await denied('extra private text field',setDoc(ref(alice,ownerUid,kind,'POL010104-1'),{...record(kind,'POL010104-1'),privateText:'synthetic forbidden'}));
 const bads=[
  ['wrong schema',kind,'POL010104-2',{schema:2}],['missing value',kind,'POL010104-3',{value:null}],
  ['wrong value type',kind,'POL010104-4',{value:'read'}],['wrong tombstone type',kind,'POL010104-5',{deleted:'false'}],
  ['wrong create revision',kind,'POL010104-6',{revision:2}],['wrong fixed timestamp',kind,'POL010104-7',{updatedAt:Timestamp.fromMillis(0)}],
  ['invalid progress key',kind,'arbitrary text',{}],['invalid bookmark key','bookmark','free text',{}],
  ['invalid PSIR key','psir','free text',{}],['invalid savedTopic key','savedTopic','free text',{}],
  ['invalid font size','pref','fontSize',{value:'xxl'}],['invalid dark mode','pref','darkMode',{value:'yes'}],
  ['invalid preference key','pref','unapproved',{value:true}],['invalid kind','customNote','POL010104-0',{}],
  ['overbound key','savedTopic',JSON.stringify(['gu','POL010104',0,'x'.repeat(600),0]),{}]
 ];
 for(const [label,knd,k,extra] of bads)await denied(label,setDoc(ref(alice,ownerUid,knd,k),{...record(knd,k),...extra}));
 const incomplete=record(kind,'POL010104-8');delete incomplete.deleted;
 await denied('missing required field',setDoc(ref(alice,ownerUid,kind,'POL010104-8'),incomplete));
 await denied('malformed item ID',setDoc(ref(alice,ownerUid,kind,'POL010104-9','not-a-sha256'),record(kind,'POL010104-9')));
 await allowed('valid bookmark',setDoc(ref(alice,ownerUid,'bookmark',key),record('bookmark',key)));
 await allowed('valid PSIR chapter',setDoc(ref(alice,ownerUid,'psir','psir_1a:0'),record('psir','psir_1a:0')));
 const topic=JSON.stringify(['gu','POL010104',0,'Understanding politics – theory',0]);
 await allowed('valid saved topic tuple incl Unicode title',setDoc(ref(alice,ownerUid,'savedTopic',topic),record('savedTopic',topic)));
 await allowed('valid dark mode preference',setDoc(ref(alice,ownerUid,'pref','darkMode'),record('pref','darkMode',false)));
 await allowed('valid text size preference',setDoc(ref(alice,ownerUid,'pref','fontSize'),record('pref','fontSize','md')));
 await denied('stale revision cannot overwrite',setDoc(a,record(kind,key,true,1,true)));
 await denied('skipped revision cannot overwrite',setDoc(a,record(kind,key,true,3,true)));
 await denied('cannot change immutable key',setDoc(a,record(kind,'POL010104-1',true,2)));
 await denied('cannot change immutable kind',setDoc(a,record('bookmark',key,true,2)));
 await denied('partial update cannot omit new revision',updateDoc(a,{deleted:true,updatedAt:serverTimestamp()}));
 await allowed('revision 1 to 2 transactional tombstone',runTransaction(alice,async tx=>{const snap=await tx.get(a);assert.equal(snap.data().revision,1);tx.set(a,record(kind,key,true,2,true));}));
 data=(await getDoc(a)).data();assert.equal(data.revision,2);assert.equal(data.deleted,true);
 await denied('old second-device revision fails after tombstone',setDoc(a,record(kind,key,true,2,false)));
 await allowed('revision 2 to 3 explicit restoration',setDoc(a,record(kind,key,true,3,false)));
 assert.equal((await getDoc(a)).data().revision,3);
 await denied('owner cannot hard-delete',deleteDoc(a));
 assert.equal((await getDoc(b)).data().revision,1,'independent account unchanged');
 console.log('PASS '+passed+' exact security-rule assertions; valid server timestamp and revision transitions, synthetic identities only');
}finally{await env.cleanup();}
