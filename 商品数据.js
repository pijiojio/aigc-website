window.ProductData=(()=>{
 const key='aigc-products-v1';
 const seed=[
  ['婴儿保温奶瓶','母婴喂养','保温设计，便于外出喂养',['保温设计','便于携带']],
  ['婴儿湿巾','母婴清洁','日常清洁，便携包装',['日常清洁','便携包装']],
  ['婴儿推车','母婴出行','可折叠设计，适合亲子出行',['可折叠设计','亲子出行']],
  ['婴儿睡袋','母婴睡眠','睡前穿着，包裹式设计',['睡前穿着','包裹式设计']],
  ['便携咖啡杯','日用饮具','便于通勤携带',['便于携带']],
  ['儿童洗发露','母婴清洁','按商品说明用于日常洗发',['日常洗发']],
  ['婴儿餐椅','母婴喂养','适合日常用餐场景',['日常用餐']],
  ['亲子背包','亲子出行','出行收纳分区设计',['分区收纳']],
  ['婴儿润肤霜','母婴护理','按商品说明用于日常肌肤护理',['日常肌肤护理']]
 ].map(([name,category,description,points],i)=>({id:'p'+i,code:'SKU'+String(i+1).padStart(4,'0'),name,category,description,points,state:'可用',price:'',stock:''}));
 function all(){try{const saved=JSON.parse(localStorage.getItem(key)||'null');return Array.isArray(saved)?saved:seed.map(p=>({...p,points:[...p.points]}));}catch(e){return seed;}}
 function save(p){const list=all(),i=list.findIndex(x=>x.id===p.id);if(i<0)list.unshift(p);else list[i]=p;localStorage.setItem(key,JSON.stringify(list));}
 function remove(id){localStorage.setItem(key,JSON.stringify(all().filter(p=>p.id!==id)));}
 function extract(text){
  return [...new Set(text.split(/[，。；、,;\n]+/).map(s=>s.trim().replace(/^[-*\d.\s]+/,'')).filter(Boolean))].slice(0,6).map(s=>s.slice(0,35));
 }
 return {all,save,remove,extract};
})();
