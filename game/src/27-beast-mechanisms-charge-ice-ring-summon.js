// 巨兽机制组一：熔心冲锋（落点红圈）、极光冰环（翻滚穿环）、瘴母召唤护体。
function mechCharge(b,dx,dy,d,p){
 spawnHazard(p.x,p.y,120,.75,b.dmg+8);
 toast("🔥 "+b.name+" 蓄力冲锋——离开红圈！");
 setTimeout(()=>{if(S.beasts.includes(b)){b.x=p.x-Math.cos(Math.atan2(dy,dx))*90;
  b.y=p.y-Math.sin(Math.atan2(dy,dx))*90;S.shake=10;burst(b.x,b.y,"#ff7a45",26,380)}},720);
}
function mechRing(b){
 S.ripples.push({x:b.x,y:b.y,r:60,max:620,gold:false,life:1,hurt:true,dmg:b.dmg,ice:true});
 if(b.phase>=2)setTimeout(()=>{if(S.beasts.includes(b))
  S.ripples.push({x:b.x,y:b.y,r:60,max:620,gold:false,life:1,hurt:true,dmg:b.dmg,ice:true})},650);
 toast("❄️ 极光冰环扩散——翻滚穿过它！");
 tone(1568,.5,.05);
}
function mechSummon(b){
 for(let i=0;i<2+b.phase;i++){
  const a=Math.random()*6.28;
  spawnMobAt(b.x+Math.cos(a)*180,b.y+Math.sin(a)*180,2);
 }
 toast("🫧 "+b.name+" 召唤护体幼体——先清小怪或直取腹部星核");
}
