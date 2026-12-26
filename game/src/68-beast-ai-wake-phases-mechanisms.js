// 巨兽 AI：靠近唤醒并报机制，3 阶段加速连招，朝向玩家决定弱点方位。
function updateBeasts(dt){const p=S.p;
 S.beasts.forEach(b=>{b.hit=Math.max(0,b.hit-dt);if(b.final&&S.purified<5)return;
  const dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy)||1;
  b.face=Math.atan2(dy,dx);
  b.phase=b.hp<b.maxhp*.33?3:b.hp<b.maxhp*.66?2:1;
  if(b.buried>0)b.buried-=dt;
  if(d<820&&b.state==="sleep"){b.state="fight";S.beastHurt=false;
   toast("✦ "+b.name+" —— "+b.mech+"（弱点："+b.weak+"）");tone(660,.6,.06);S.shake=10}
  if(b.state!=="fight"||b.buried>0)return;
  const spdB=(b.kind==="dive"?150:b.kind==="twin"?105:62)*(1+(b.phase-1)*.38);
  const keep=b.kind==="breath"||b.kind==="slow"?300:165;
  if(d>keep){b.x+=dx/d*spdB*dt;b.y+=dy/d*spdB*dt}
  if(b.kind==="slow"&&d<340)S.slowT=Math.max(S.slowT,.25);
  b.atkCd-=dt;
  if(b.atkCd<=0){b.atkCd=Math.max(1.45,3.4-b.phase*.55);
   beastMechanism(b,dx,dy,d,p);
   if(b.phase===3&&b.kind!=="final")
    setTimeout(()=>{if(S.beasts.includes(b)&&S.mode==="play")
     beastMechanism(b,p.x-b.x,p.y-b.y,Math.hypot(p.x-b.x,p.y-b.y)||1,p)},900);
   if(d<175)damagePlayer(b.dmg)} });
}
