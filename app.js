const TON='UQD5g86N5EKqaHGdExu_ObntnODsrd0VubcX5uPQa0bkHz06';
let d={s:0,e:500,me:500,p:1,c1:50,el:1,c2:50,m1:0,c3:100,m2:0,c4:500,t:{},w:'',wn:'',tx:[]};
try{let sv=localStorage.getItem('krk15');if(sv)d=Object.assign(d,JSON.parse(sv))}catch(e){}
const g=id=>document.getElementById(id);
let pC=0,pN='100000000',pM='';

try{if(window.Telegram&&Telegram.WebApp){Telegram.WebApp.ready();Telegram.WebApp.expand()}}catch(e){}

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
  g('wSub').textContent=d.w?d.wn+': '+d.w.slice(0,6)+'...'+d.w.slice(-4):'Обери гаманець для підключення';
  g('wBtn').textContent=d.w?'✓ '+d.wn+' ('+d.w.slice(0,5)+'...)':'💎 Connect Wallet';
  g('wBtn').classList.toggle('ok',!!d.w);
  g('rk').textContent=d.s>=25000?'Ліга: Володар 👑':d.s>=5000?'Ліга: Гігант 🌊':d.s>=1000?'Ліга: Мисливець 🔱':'Ліга: Кракен 🐙';
  try{localStorage.setItem('krk15',JSON.stringify(d))}catch(e){}
}

g('wBtn').onclick=()=>{if(d.w){d.w='';d.wn='';ui()}else g('wModal').classList.add('open')};
window.connW=name=>{
  let v=(prompt('Вставте вашу TON-адресу з '+name+' (починається на UQ або EQ):')||'').trim();
  if(/^(UQ|EQ)[A-Za-z0-9_-]{46}$/.test(v)){d.w=v;d.wn=name;g('wModal').classList.remove('open');ui()}
  else if(v){alert('Невірний формат! Вставте справжню 48-символьну адресу з '+name)}
};
window.openPay=(c,n,t)=>{
  if(!d.w){g('wModal').classList.add('open');return}
  pC=c;pN=n;pM='krk'+Math.floor(10000+Math.random()*90000);
  g('mTon').textContent=t;g('mMemo').textContent=pM;g('payModal').classList.add('open');
};
window.sendTon=app=>{
  let q=TON+'?amount='+pN+'&text='+pM;
  let link=app==='tg'?'https:'+'/'+'/t.me/wallet?startattach=ton_transfer_'+q:'https:'+'/'+'/://tonkeeper.com;
  try{
    if(app==='tg'&&window.Telegram&&Telegram.WebApp.openTelegramLink) Telegram.WebApp.openTelegramLink(link);
    else if(window.Telegram&&Telegram.WebApp.openLink) Telegram.WebApp.openLink(link);
    else window.open(link,'_blank');
  }catch(e){window.open(link,'_blank')}
};
window.verifyTon=async()=>{
  let b=g('chkBtn');b.textContent='⏳ Перевіряємо блокчейн...';
  try{
    let r=await fetch('https:'+'/'+'/tonapi.io/v2/blockchain/accounts/'+TON+'/transactions?limit=15');
    let j=await r.json();
    let ok=(j.transactions||[]).find(t=>t.in_msg&&Number(t.in_msg.value)>=Number(pN)&&(t.in_msg.decoded_body&&t.in_msg.decoded_body.text===pM)&&!d.tx.includes(t.hash));
    if(ok){
      d.tx.push(ok.hash);d.s+=pC;ui();g('payModal').classList.remove('open');
      alert('✅ Оплата підтверджена! +'+pC.toLocaleString()+' 🌊');
    }else{
      alert('❌ Платіж з кодом '+pM+' ще не знайдено. Якщо ви вже переказали TON, зачекайте 15 сек і натисніть ще раз.');
    }
  }catch(e){alert('Мережа TON зараз зайнята, спробуйте натиснути перевірку ще раз через 5 секунд.')}
  b.textContent='🔍 Перевірити оплату в блокчейні';
};

g('btn').onclick=e=>{
  if(d.e>=d.p){
    d.s+=d.p;d.e-=d.p;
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
