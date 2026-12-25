window.MediaStore=(()=>{
 function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('aigc-media-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
 async function put(id,file){const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction('files','readwrite');t.objectStore('files').put(file,id);t.oncomplete=()=>{d.close();resolve();};t.onerror=()=>reject(t.error);});}
 async function get(id){const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction('files'),r=t.objectStore('files').get(id);r.onsuccess=()=>{d.close();resolve(r.result);};r.onerror=()=>reject(r.error);});}
 function illustration(a){
  const box=document.createElement('div');box.className='mediaillustration';
  const icon=a.icon||(/视频/.test(a.type)?'图片':'巾');
  box.innerHTML='<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#e6f2f0"/><stop offset="1" stop-color="#a8c9c2"/></linearGradient><linearGradient id="surface" x2="0" y2="1"><stop stop-color="#bdd9d1"/><stop offset="1" stop-color="#82aaa1"/></linearGradient></defs><rect width="320" height="180" fill="url(#bg)"/><circle cx="260" cy="35" r="60" fill="#fff" opacity=".28"/><path d="M0 127 Q130 112 320 130 V180 H0Z" fill="url(#surface)"/><ellipse cx="160" cy="151" rx="74" ry="12" fill="#527b72" opacity=".25"/></svg>';
  const product=document.createElement('span');product.className='illustrationproduct';product.textContent=icon;box.append(product);
  return box;
 }
 function mount(container,a,play=false){
  container.replaceChildren(illustration(a));
  if(a.mediaId){get(a.mediaId).then(file=>{
   if(!file||!container.isConnected)return;
   const url=URL.createObjectURL(file),media=document.createElement(file.type.startsWith('video/')?'video':'img');
   media.src=url;media.className='actualmedia';if(media.tagName==='VIDEO'){media.controls=play;media.preload='metadata';}
   media.onload=()=>{};container.replaceChildren(media);
  }).catch(()=>{});}
 }
 return {put,get,mount,illustration};
})();
