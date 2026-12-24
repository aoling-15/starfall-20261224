// 巨兽 AI：靠近唤醒并报机制，血量越低阶段越高、跑得越快攻得越勤。
function updateBeasts(dt){const p=S.p;
 S.beasts.forEach(b=>{b.hit=Math.max(0,b.hit-dt);if(b.final&&S.purified<5)return;
  const dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy)||1;
  b.phase=b.hp<b.maxhp*.33?3:b.hp<b.maxhp*.66?2:1;
  if(d<760&&b.state==="sleep"){b.state="fight";S.beastHurt=false;
   toast("✦ "+b.name+" —— "+b.mech);tone(147,.8,.07);S.shake=10}
  if(b.state!=="fight")return;
  const spdB=(b.kind==="dive"?150:62)*(1+(b.phase-1)*.35);
  if(d>150){b.x+=dx/d*spdB*dt;b.y+=dy/d*spdB*dt}
  b.atkCd-=dt;
  if(b.atkCd<=0){b.atkCd=Math.max(1.5,3.2-b.phase*.5);
   beastMechanism(b,dx,dy,d,p);
   if(d<190)damagePlayer(b.dmg)} });
}
