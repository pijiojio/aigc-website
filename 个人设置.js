window.PersonalSettings=(()=>{
 const key='aigc-personal-v1';
 const defaults={name:'用增运营',landing:'营销首页',period:'7',notify:true,reviewNotify:true};
 function read(){try{return {...defaults,...JSON.parse(localStorage.getItem(key)||'{}')};}catch(e){return {...defaults};}}
 function save(patch){localStorage.setItem(key,JSON.stringify({...read(),...patch}));}
 function refreshHeader(){
  const user=document.querySelector('.top .user');if(!user)return;
  const name=read().name;
  [...user.childNodes].filter(n=>n.nodeType===3).forEach(n=>n.textContent=name+' ');
  const avatar=user.querySelector('.avatar');if(avatar)avatar.textContent=name.slice(0,1);
 }
 function initialize(){
  refreshHeader();
  const period=document.getElementById('period');
  if(period&&['7','14','30'].includes(read().period)){period.value=read().period;period.dispatchEvent(new Event('change'));}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize);else initialize();
 return {read,save,refreshHeader};
})();
