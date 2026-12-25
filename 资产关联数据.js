window.AssetData=(()=>{
 const key='aigc-assets-v3',legacyKey='aigc-assets-v2';
 const today=()=>new Date().toLocaleDateString('zh-CN',{month:'2-digit',day:'2-digit'});
 function seed(){
  const products=ProductData.all();
  const rows=products.map(p=>({id:'product-cover-'+p.id,productId:p.id,productNameSnapshot:p.name,name:p.name+' 商品主图',type:'商品图片',brand:p.brand||'',source:'商品库同步',date:today(),symbol:p.name.slice(0,2),mediaId:p.mediaId||'',remoteUrl:p.mediaId?'':(p.imageUrl||''),mediaType:(p.mediaId||p.imageUrl)?'image/*':''}));
  const wet=products.find(p=>p.name==='婴儿湿巾'),sleep=products.find(p=>p.name==='婴儿睡袋');
  if(wet)rows.push({id:'demo-wet-wipes-video',productId:wet.id,productNameSnapshot:wet.name,name:'婴儿湿巾 / 使用演示',type:'商品视频',brand:wet.brand||'',source:'手动上传',date:today(),symbol:'视频'});
  if(sleep)rows.push({id:'demo-sleeping-bag-scene',productId:sleep.id,productNameSnapshot:sleep.name,name:'婴儿睡袋 / 场景图',type:'商品图片',brand:sleep.brand||'',source:'手动上传',date:today(),symbol:'袋'});
  rows.push({id:'brand-0',name:'初芽 / 品牌标识',type:'品牌 Logo',brand:'初芽',source:'品牌资产库',date:today(),symbol:'初芽'},{id:'brand-1',name:'初芽 / 品牌视觉规范',type:'品牌规范',brand:'初芽',source:'品牌资产库',date:today(),symbol:'文件'},{id:'brand-2',name:'品牌标题字体',type:'字体',brand:'初芽',source:'品牌资产库',date:today(),symbol:'Aa'});
  return rows;
 }
 function read(){
  try{
   let saved=JSON.parse(localStorage.getItem(key)||'null');
   if(!Array.isArray(saved)){
    const legacy=JSON.parse(localStorage.getItem(legacyKey)||'null');
    saved=Array.isArray(legacy)?legacy.map((a,i)=>({...a,id:a.id||'migrated-'+i})):seed();
    localStorage.setItem(key,JSON.stringify(saved));
   }
   return saved;
  }catch(e){return seed();}
 }
 function write(list){localStorage.setItem(key,JSON.stringify(list.map(({product,productCode,url,mime,...a})=>a)));}
 function normalized(list){
  const products=ProductData.all();
  return list.map((a,i)=>{
   const matched=a.productId?products.find(p=>p.id===a.productId):products.find(p=>p.name===a.product);
   return {...a,id:a.id||'asset-'+i,productId:matched?.id||a.productId||null,product:matched?.name||a.productNameSnapshot||a.product||'',productCode:matched?.code||'',brand:a.brand||matched?.brand||''};
  });
 }
 function all(){
  let list=read(),changed=false;const ids=new Set(list.map(a=>a.id));
  ProductData.all().forEach(p=>{
   const id='product-cover-'+p.id;
   if(!ids.has(id)){list.push({id,productId:p.id,productNameSnapshot:p.name,name:p.name+' 商品主图',type:'商品图片',brand:p.brand||'',source:'商品库同步',date:today(),symbol:p.name.slice(0,2),mediaId:p.mediaId||'',remoteUrl:p.imageUrl||'',mediaType:(p.mediaId||p.imageUrl)?'image/*':''});changed=true;}
   else{
    const i=list.findIndex(a=>a.id===id),old=list[i];
    if(old.productId!==p.id||old.productNameSnapshot!==p.name||old.mediaId!==(p.mediaId||'')||old.remoteUrl!==(p.mediaId?'':(p.imageUrl||''))||old.brand!==(p.brand||'')){
     list[i]={...old,productId:p.id,productNameSnapshot:p.name,name:old.name||p.name+' 商品主图',mediaId:p.mediaId||'',mediaType:p.mediaId?'image/*':'',brand:p.brand||old.brand||''};changed=true;
    }
   }
  });
  if(changed)write(list);
  return normalized(list);
 }
 function save(a){
  const list=read(),i=list.findIndex(x=>x.id===a.id),clean={...a};
  delete clean.product;delete clean.productCode;delete clean.url;delete clean.mime;
  if(i<0)list.unshift(clean);else list[i]={...list[i],...clean};
  write(list);return clean.id;
 }
 function syncProduct(p){
  if(!p||!p.id)return null;
  return save({id:'product-cover-'+p.id,productId:p.id,productNameSnapshot:p.name,name:p.name+' 商品主图',type:'商品图片',brand:p.brand||'',source:'商品库同步',date:today(),symbol:(p.name||'商品').slice(0,2),mediaId:p.mediaId||'',mediaType:p.mediaId?'image/*':''});
 }
 function forProduct(id){return all().filter(a=>a.productId===id);}
 function detachProduct(id){
  const p=ProductData.all().find(x=>x.id===id);
  write(read().map(a=>a.productId===id?{...a,productId:null,productNameSnapshot:p?.name||a.productNameSnapshot||a.product||'',brand:a.brand||p?.brand||''}:a));
 }
 return {all,save,syncProduct,forProduct,detachProduct};
})();