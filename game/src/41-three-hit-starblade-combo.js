// 三段星刃连击：第三段重击倍率拉满，扇形判定、击退小怪、命中充大招。
function attack(){const p=S.p;if(p.atk>0||S.mode!=="play")return;
 p.combo=(p.comboT>0)?(p.combo+1)%3:0;p.comboT=.9;p.atk=.28;
 const mult=[1,1.15,1.7*S.stats.combo][p.combo],range=118,arc=1.9;
 tone(SCALE[p.combo+1],.18,.045);let hitAny=false;
 const strike=(e,isBeast)=>{const d=Math.hypot(e.x-p.x,e.y-p.y),r=range+(isBeast?70*e.scale/2.6:26);
  if(d>r)return;let da=Math.atan2(e.y-p.y,e.x-p.x)-p.face;
  while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;if(Math.abs(da)>arc/2&&d>44)return;
  const dmg=Math.round((16+Math.random()*8)*mult*S.stats.dmg);e.hp-=dmg;e.hit=.15;hitAny=true;
  float(e.x,e.y-40,"-"+dmg,p.combo===2?"#ffe066":"#fff");
  burst(e.x,e.y,isBeast?"#c9a6ff":"#b26bff",p.combo===2?16:8,300);
  if(!isBeast){e.vx+=Math.cos(p.face)*260;e.vy+=Math.sin(p.face)*260}
  if(e.hp<=0)isBeast?killBeast(e):killMob(e)};
 [...S.mobs].forEach(m=>strike(m,false));[...S.beasts].forEach(b=>{
  if(b.final&&S.purified<5){if(Math.hypot(b.x-p.x,b.y-p.y)<range+90)toast("🔒 净化 5 大区域后，最终巨兽才会苏醒");return}
  strike(b,true)});
 if(hitAny){S.p.ult=Math.min(100,S.p.ult+6*S.stats.ult);S.shake=Math.max(S.shake,p.combo===2?6:2)}}
