const W='UQD5g86N5EKqaHGdExu_ObntnODsrd0VubcX5uPQa0bkHz06';
let d={s:0,e:500,me:500,p:1,c1:50,el:1,c2:50,m1:0,c3:100,m2:0,c4:500,t:{}};
try{let sv=localStorage.getItem('gh_v1');if(sv)d=Object.assign(d,JSON.parse(sv))}catch(e){}
const g=id=>document.getElementById(id);
try{window.Telegram.WebApp.ready();window.Telegram.WebApp.expand()}catch(e){}
function ui(){
  g('sc').textContent=Math.floor(d.s).toLocaleString();
  g('au').textContent=d.m1*2+d.m2*10;
  g('en').textContent=d.e;g('men').textContent=d.me;
  g('fl').style.width=(d.e/d.me*100)+'%';
  g('l1').textContent=d.p;g('c1').textContent=d.c1;
  g('l2').textContent=d.el;g('c2').textContent=d.c2;
  g('l3').textContent=d.m1;g('c3').textContent=d.c3;
  g('l4').textContent=d.m2;g('c4').textContent=d.c4;
  ['t1','t2','t3'].forEach(k=>{if(d.t[k]){g('b'+k).textContent='Готово ✓';g('b'+k).classList.add('done')}});
  g('rk').textContent=d.s>=25000?'Ліга: Магнат 👑':d.s>=5000?'Ліга: Майстер 💎':d.s>=1000?'Ліга: Шукач 🚀':'Ліга: Новачок 🎁';
  try{localStorage.setItem('gh_v1',JSON.stringify(d))}catch(e){}
}
g('btn').onpointerdown=e=>{
  e.preventDefault();
  if(d.e>=d.p){
    d.s+=d.p;d.e-=d.p;
    try{window.Telegram.WebApp.HapticFeedback.impactOccurred('light')}catch(e){}
    let f=document.createElement('div');f.className='fly';f.textContent='+'+d.p;
    let r=g('ar').getBoundingClientRect();
    f.style.left=(e.clientX-r.left-15)+'px';f.style.top=(e.clientY-r.top-20)+'px';
    g('ar').appendChild(f);setTimeout(()=>f.remove(),700);ui();
  }
};
g('u1').onclick=()=>{if(d.s>=d.c1){d.s-=d.c1;d.p++;d.c1=Math.round(d.c1*1.7);ui()}};
g('u2').onclick=()=>{if(d.s>=d.c2){d.s-=d.c2;d.el++;d.me+=250;d.e=d.me;d.c2=Math.round(d.c2*1.7);ui()}};
g('u3').onclick=()=>{if(d.s>=d.c3){d.s-=d.c3;d.m1++;d.c3=Math.round(d.c3*1.7);ui()}};
g('u4').onclick=()=>{if(d.s>=d.c4){d.s-=d.c4;d.m2++;d.c4=Math.round(d.c4*1.7);ui()}};
g('t1').onclick=()=>{if(!d.t.t1){d.t.t1=1;d.s+=500;ui()}};
g('t2').onclick=()=>{if(!d.t.t2){d.t.t2=1;d.s+=1000;ui()}};
g('t3').onclick=()=>{if(!d.t.t3){d.t.t3=1;d.s+=2000;ui()}};
document.querySelectorAll('.tab').forEach(tb=>tb.onclick=()=>{
  document.querySelectorAll('.page,.tab').forEach(x=>x.classList.remove('active'));
  g(tb.dataset.p).classList.add('active');tb.classList.add('active');
});
setInterval(()=>{if(d.e<d.me)d.e=Math.min(d.me,d.e+2);d.s+=(d.m1*2+d.m2*10);ui()},1000);
ui();
let tc=null;
try{
  if(window.TON_CONNECT_UI){
    tc=new TON_CONNECT_UI.TonConnectUI({manifestUrl:location.origin+'/tonconnect-manifest.json',buttonRootId:'ton-connect'});
    tc.onStatusChange(w=>g('wSub').textContent=w?'Гаманець підключено ✅':'Підключи гаманець для покупок');
  }
}catch(e){}
window.buyPack=async(c,n)=>{
  if(!tc)return alert('Оновіть сторінку для завантаження гаманця');
  if(!tc.connected)return await tc.openModal();
  try{
    let r=await tc.sendTransaction({validUntil:Math.floor(Date.now()/1000)+600,messages:[{address:W,amount:n}]});
    if(r){d.s+=c;ui();alert('Успішно! +'+c.toLocaleString()+' 🎁')}
  }catch(e){alert('Оплату скасовано')}
};
