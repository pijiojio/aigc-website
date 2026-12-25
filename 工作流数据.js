window.FlowData=(()=>{
 const key='aigc-workflow-v2';
 const read=()=>{try{return JSON.parse(localStorage.getItem(key))||{tasks:[],handoffs:[],ads:[]};}catch(e){return {tasks:[],handoffs:[],ads:[]};}};
 const write=d=>localStorage.setItem(key,JSON.stringify(d));
 const baseTasks=4+DemoCases.cases.length;
 function submit(brief,products,session=null,parentId=null){
  const d=read(),id=baseTasks+d.tasks.length;
  const task={id,name:(brief['活动节点']||'营销')+'  /  '+products.join('、')+'  /  '+(brief['营销目标']||'素材生成'),product:products.join('、'),products,type:'视频',status:'生成中',done:0,total:12,review:'待审核',created:new Date().toISOString(),brief,session,parentId,
   version:parentId===null?1:((d.tasks.find(t=>t.id===parentId)?.version||1)+1)};
  d.tasks.push(task);write(d);return id;
 }
 function tasks(){
  const d=read();let changed=false;
  d.tasks.forEach(t=>{if(t.status==='生成中'&&Date.now()-new Date(t.created).getTime()>3000){t.status='生成完成';t.done=t.total;changed=true;}});
  if(changed)write(d);return d.tasks;
 }
 function batch(id){
  const d=read(),t=d.tasks.find(t=>t.id===id);if(!t)return null;
  if(!t.assets&&t.status==='生成完成'){
   t.assets=Array.from({length:t.total},(_,i)=>({name:t.products[i%t.products.length]+'  /  '+['场景展示','商品特写','使用过程','卖点演示'][i%4]+' '+(i+1),type:i%3?'视频':'图片',spec:i%3?'1080P  /  5秒  /  9:16':'1080P  /  9:16',status:'待审核',index:i}));
   write(d);
  }
  return t;
 }
 function saveBatch(id,assets,reviewed=false){
  const d=read(),t=d.tasks.find(t=>t.id===id);if(!t)return;
  t.assets=assets;if(reviewed)t.review='已审核';write(d);
 }
 function handoff(assets){
  const d=read(),id=d.handoffs.length+1;
  d.handoffs.push({id,assets:assets.map(a=>({name:a.name,task:a.task,index:a.index,type:a.type,spec:a.spec,mediaId:a.mediaId})),created:new Date().toISOString()});
  write(d);return id;
 }
 function createAd(name,handoffId){
  const d=read(),h=d.handoffs.find(h=>h.id===handoffId);if(!h)return null;
  const first=h.assets[0],t=d.tasks.find(t=>t.id===first.task);
  const id=5+DemoCases.cases.length+d.ads.length;
  const ad={name,product:t?.products?.[0]||first.name.split('  /  ')[0],type:'视频',status:'待交付',spec:'1080P  /  15秒  /  9:16',icon:'视频',theme:'人工合成',task:t?.name||'素材批次',color:['#e2edff','#c3d7fb'],handoffId,created:new Date().toISOString(),sourceAssets:h.assets};
  d.ads.push(ad);write(d);return id;
 }
 function updateAd(id,patch){const d=read(),a=d.ads[id-5-DemoCases.cases.length];if(a){Object.assign(a,patch);write(d);}}
 function preview(a,play=false){
  const box=document.createElement('div');box.className='mediapreview';MediaStore.mount(box,a,play);return box;
 }
 function savePerformance(row){
  const d=read();d.performance=d.performance||[];
  const i=d.performance.findIndex(r=>r.adId===row.adId&&r.date===row.date&&r.channel===row.channel);
  if(i<0)d.performance.push(row);else d.performance[i]=row;write(d);
 }
 function draft(id,value){
  const k='aigc-session-draft-'+id;
  try{if(value!==undefined){localStorage.setItem(k,JSON.stringify(value));return value;}return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}
 }
 function clearDraft(id){try{localStorage.removeItem('aigc-session-draft-'+id);}catch(e){}}
 return {draft,clearDraft,read,submit,tasks,batch,saveBatch,handoff,createAd,updateAd,preview,baseTasks,savePerformance};
})();
