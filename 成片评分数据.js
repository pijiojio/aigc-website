window.AdScores=(()=>{
 const weights=[.3,.3,.2,.2], key='aigc-finished-scores-v1';
 const seed=[
  {id:0,product:'婴儿湿巾',channel:'抖音信息流',scores:[86,88,95,82]},
  {id:1,product:'婴儿睡袋',channel:'抖音信息流',scores:[90,87,96,85]},
  {id:2,product:'婴儿保温奶瓶',channel:'其他渠道',scores:null},
  {id:3,product:'婴儿推车',channel:'抖音信息流',scores:null},
  {id:4,product:'婴儿湿巾',channel:'其他渠道',scores:null}
 ];
 seed.push(...DemoCases.cases.map((a,i)=>({id:i+5,product:a.product,channel:'抖音信息流',scores:i%3===0?[84,87,94,80]:null})));
 function read(){try{const saved=JSON.parse(localStorage.getItem(key)||'{}');const dynamic=FlowData.read().ads.map((a,i)=>({id:seed.length+i,product:a.product,channel:a.channel||'其他渠道',scores:null}));
 return [...seed,...dynamic].map(a=>({...a,...(saved[a.id]||{})}));}catch(e){return seed;}}
 function history(id){try{return JSON.parse(localStorage.getItem('aigc-score-history-'+id)||'[]');}catch(e){return [];}}
 function save(id,scores){let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}');saved[id]={scores,updated:new Date().toISOString()};localStorage.setItem(key,JSON.stringify(saved));
  const h=history(id);h.unshift(saved[id]);localStorage.setItem('aigc-score-history-'+id,JSON.stringify(h.slice(0,20)));}catch(e){}}
 function total(scores){return scores? scores.reduce((a,v,i)=>a+v*weights[i],0):null;}
 return {weights,read,save,total,history};
})();
