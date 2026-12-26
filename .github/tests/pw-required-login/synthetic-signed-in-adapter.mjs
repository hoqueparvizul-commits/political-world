// CI-only replacement in disposable checkout, never a production path.
// All legacy app behavior tests run with a verified synthetic Google identity.
export const APP_NAME='political-world-auth-v1';
export const validConfig=c=>c.projectId==='political-world-study';
export const friendlyError=()=> 'Synthetic provider error';
export async function prepareAccount(){
 let cb=null;
 return {watch(fn){cb=fn;queueMicrotask(()=>fn({uid:'ci-synthetic-pw',displayName:'Synthetic test account',email:'synthetic@example.invalid'}));return()=>{cb=null};},signIn(){throw Error('CI fixture must not request sign-in');},signOut(){cb?.(null);return Promise.resolve();},studySync(){throw Error('No sync consent in legacy fixture');}};
}
