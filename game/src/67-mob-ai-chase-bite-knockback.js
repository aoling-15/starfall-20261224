// 怪物 AI：贴身追咬，带击退速度衰减，咬一口进冷却。
function updateMobs(dt){const p=S.p;
 S.mobs.forEach(m=>{m.hit=Math.max(0,m.hit-dt);m.atkCd-=dt;m.wob+=dt*6;
  const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)||1;
  if(d>52){m.x+=(dx/d*105*m.sp.sp+m.vx)*dt;m.y+=(dy/d*105*m.sp.sp+m.vy)*dt}
  else if(m.atkCd<=0){m.atkCd=1.1;damagePlayer(m.sp.dmg)}
  m.vx*=.86;m.vy*=.86});
}
