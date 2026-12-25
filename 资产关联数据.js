window.AssetData=(()=>{
 const key='aigc-assets-v2';
 function seed(){
  const products=ProductData.all();
  return [
   ...products.map(p=>({id:'asset-'+p.id,productId:p.id,name:p.name+' 商品主图',type:'商品图片',brand:p.brand||'初芽',source:'商品库同步',date:'12月10日',symbol:p.name.slice(0,2),mediaId:p.mediaId})),
   ...['品牌标识','品牌视觉规范','品牌标题字体'].map((name,i)=>({id:'brand-'+i,name:'初芽 '+name,type:['品牌 Logo','品牌规范','字体'][i],brand:'初芽',source:'品牌资产库',date:'12月05日'}))
  ];
 }
 function all(){
  let list;try{list=JSON.parse(localStorage.getItem(key)||'null')||seed();}catch(e){list=seed();}
  const products=ProductData.all();
  return list.map(a=>{const p=products.find(p=>p.id===a.productId);return {...a,product:p?.name||'',productCode:p?.code||''};});
 }
 function write(list){localStorage.setItem(key,JSON.stringify(list.map(({product,productCode,url,...a})=>a)));}
 function save(a){const list=all(),i=list.findIndex(x=>x.id===a.id);if(i<0)list.unshift(a);else list[i]={...list[i],...a};write(list);return a.id;}
 function forProduct(id){return all().filter(a=>a.productId===id);}
 function detachProduct(id){write(all().map(a=>a.productId===id?{...a,productId:null}:a));}
 return {all,save,forProduct,detachProduct};
})();
