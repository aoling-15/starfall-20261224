// 三段星刃连击：弱点 ×1.7、晶甲正面减伤反伤，扇形判定、击退小怪、命中充大招。
function attack(){const p=S.p;if(p.atk>0||S.mode!=="play")return;
 p.combo=(p.comboT>0)?(p.combo+1)%3:0;p.comboT=.9;p.atk=.28;
 const mult=[1,1.15,1.7*S.stats.combo][p.combo],range=138,arc=2.0;
 tone(SCALE[p.combo+1],.18,.045);let hitAny=false;
 const strike=(e,isBeast)=>{const d=Math.hypot(e.x-p.x,e.y-p.y),r=range+(isBeast?78*e.scale/2.6:26);
  if(d>r)return;let da=Math.atan2(e.y-p.y,e.x-p.x)-p.face;
  while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;if(Math.abs(da)>arc/2&&d>44)return;
  if(isBeast&&e.buried>0){float(e.x,e.y-50,"钻地中…","#c9a6ff");return}
  let dmg=Math.round((16+Math.random()*8)*mult*S.stats.dmg);
  let tag="";
  if(isBeast&&beastWeakHit(e)){dmg=Math.round(dmg*1.7);tag=" 弱点×1.7"}
  else if(isBeast&&e.kind==="armor"){dmg=Math.max(1,Math.round(dmg*.3));tag=" 晶甲减伤";
   float(p.x,p.y-56,"反伤 -6","#ff5a7a");setTimeout(()=>damagePlayer(6),10)}
  e.hp-=dmg;e.hit=.15;hitAny=true;
  float(e.x,e.y-56,"-"+dmg+tag,tag?"#ffe066":p.combo===2?"#ffe066":"#fff");
  burst(e.x,e.y,isBeast?"#ffd977":"#b26bff",p.combo===2?18:9,320);
  if(!isBeast){e.vx+=Math.cos(p.face)*280;e.vy+=Math.sin(p.face)*280}
  if(e.hp<=0)isBeast?killBeast(e):killMob(e)};
 [...S.mobs].forEach(m=>strike(m,false));[...S.beasts].forEach(b=>{
  if(b.final&&S.purified<5){if(Math.hypot(b.x-p.x,b.y-p.y)<range+90)toast("🔒 净化 5 大区域后，最终巨兽才会苏醒");return}
  strike(b,true)});
 if(hitAny){S.p.ult=Math.min(100,S.p.ult+6*S.stats.ult);S.shake=Math.max(S.shake,p.combo===2?6:2)}}
