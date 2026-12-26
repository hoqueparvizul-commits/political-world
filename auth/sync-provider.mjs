import {APP_NAME} from './adapter.mjs';
import {validItem,itemId,same,revisionOf} from './sync-model.mjs';
const SDK='https://www.gstatic.com/firebasejs/13.5.1/';
export async function createSyncProvider(app,auth,uid,load=()=>import(SDK+'firebase-firestore.js')){
  if(app.name!==APP_NAME||app.options.projectId!=='political-world-study')throw new Error('PW_PROJECT_MISMATCH');
  function check(){if(auth.currentUser?.uid!==uid||auth.currentUser?.emailVerified!==true||!auth.currentUser?.providerData?.some(p=>p.providerId==='google.com'))throw new Error('PW_ACCOUNT_CHANGED');}
  check();const api=await load();check();
  const db=api.getFirestore(app),coll=api.collection(db,'politicalWorldUsers',uid,'studyItems');
  async function decode(doc){const d=doc.data();if(!validItem(d)||d.schema!==1||!Number.isSafeInteger(d.revision)||d.revision<1||await itemId(d)!==doc.id)throw new Error('PW_INVALID_REMOTE_ITEM');return {...d,updatedAt:undefined};}
  return {
    async read(){check();const snap=await api.getDocsFromServer(coll);check();return Promise.all(snap.docs.map(decode));},
    listen(onItems,onError){check();let alive=true,seq=0;
      const unsubscribe=api.onSnapshot(coll,{includeMetadataChanges:true},snap=>{
        const version=++seq;
        if(!alive||snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;
        Promise.all(snap.docs.map(decode)).then(rows=>{if(alive&&version===seq){check();onItems(rows);}},onError).catch(onError);
      },onError);return ()=>{alive=false;unsubscribe();};},
    async write(item,expected){check();const id=await itemId(item);check();const ref=api.doc(coll,id);
      return api.runTransaction(db,async tx=>{check();const snap=await tx.get(ref);check();const old=snap.exists()?await decode(snap):null;check();
        if(same(item,old))return old;
        if(revisionOf(old)!==expected)throw Object.assign(new Error('PW_CONFLICT'),{code:'PW_CONFLICT',remote:old});
        tx.set(ref,{schema:1,kind:item.kind,key:item.key,value:item.value,deleted:item.deleted,revision:expected+1,updatedAt:api.serverTimestamp()});
        return {schema:1,...item,revision:expected+1};
      });
    }
  };
}
