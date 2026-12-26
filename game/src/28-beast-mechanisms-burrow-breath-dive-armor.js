// 巨兽机制组二：钻地破土、扇形吐息、俯冲红圈、晶甲正面减伤反伤（被动在攻击判定里）。
function mechBurrow(b,p){
 toast("🦂 "+b.name+" 钻入沙下——看脚下红圈！");
 b.buried=1.1;
 spawnHazard(p.x,p.y,140,1.05,b.dmg+10);
 setTimeout(()=>{if(S.beasts.includes(b)){b.x=p.x+120;b.y=p.y+40;b.buried=0;
  S.shake=12;burst(b.x,b.y,"#ffd977",34,420)}},1050);
}
function mechBreath(b,dx,dy){
 const a=Math.atan2(dy,dx);
 spawnHazard(b.x,b.y,430,.85,b.dmg+6,"sector",a,1.15);
 if(b.phase>=3)setTimeout(()=>{if(S.beasts.includes(b))
  spawnHazard(b.x,b.y,430,.8,b.dmg+6,"sector",a+.55,1.15)},700);
 toast("🌊 潮汐吐息横扫——绕到扇形外侧！");
}
function mechDive(b,p){
 spawnHazard(p.x,p.y,150,.8,b.dmg+12);
 toast("🦅 裂空星隼俯冲——影子落点就是红圈！");
 setTimeout(()=>{if(S.beasts.includes(b)){b.x=p.x+150;b.y=p.y-60;S.shake=11;
  burst(b.x,b.y,"#9fe8ff",30,400)}},780);
}
function mechArmor(b,p){
 spawnHazard(b.x,b.y,210,.9,b.dmg,"circle");
 toast("🐢 晶甲震地——正面打它减伤反伤，绕后打腹甲裂缝！");
}
