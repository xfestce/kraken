const W='UQD5g86N5EKqaHGdExu_ObntnODsrd0VubcX5uPQa0bkHz06';
let d={s:0,e:500,me:500,p:1,c1:50,el:1,c2:50,m1:0,c3:100,m2:0,c4:500,t:{}};ui();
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
