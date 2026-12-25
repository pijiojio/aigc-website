window.DemoCases=(()=>{
 const products=['婴儿湿巾','婴儿睡袋','婴儿保温奶瓶','婴儿推车','儿童洗发露','婴儿餐椅','亲子背包','婴儿润肤霜'];
 const themes=['日常清洁','睡前陪伴','便携出行','开箱展示','细节特写','节日礼赠','使用场景','卖点展示'];
 const icons=['巾','袋','瓶','车','霜','椅','包','霜'];
 const cases=Array.from({length:32},(_,i)=>{
  const p=i%8,t=Math.floor(i/8);
  return {name:products[p]+'  /  '+themes[(p+t*2)%8],product:products[p],type:i%3===0?'图片':'视频',icon:icons[p],theme:themes[(p+t*2)%8],task:'母婴营销批次 '+(i+1),spec:i%3===0?'1080P  /  1:1':'1080P  /  15秒  /  9:16',status:['待交付','投放中','已结束','待交付','已交付'][i%5],color:[['#e2edff','#c3d7fb'],['#e1f3ed','#bfe2d5'],['#f8e9dc','#f2cdb3']][i%3]};
 });
 function pager(key,total,draw){
  let state=pages[key];if(!state)state=pages[key]={page:0};
  const count=Math.max(1,Math.ceil(total/size));state.page=Math.min(state.page,count-1);
  let bar=document.getElementById('pager-'+key);
  if(!bar){bar=document.createElement('div');bar.id='pager-'+key;bar.className='demopager';const target=document.querySelector('#'+key);target.insertAdjacentElement('afterend',bar);}
  bar.replaceChildren();
  const text=document.createElement('span');text.textContent='共 '+total+' 条  /  第 '+(state.page+1)+' / '+count+' 页';bar.append(text);
  function button(label,n,disabled){const b=document.createElement('button');b.className='secondary';b.textContent=label;b.disabled=disabled;b.onclick=()=>{state.page=n;draw();};bar.append(b);}
  button('上一页',state.page-1,state.page===0);button('下一页',state.page+1,state.page===count-1);
  return [state.page*size,(state.page+1)*size];
 }
 const pages={},size=8;
 return {cases,products,pager,reset:key=>{if(pages[key])pages[key].page=0;}};
})();
