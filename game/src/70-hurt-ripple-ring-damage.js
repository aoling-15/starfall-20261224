// 伤害涟漪判定：环扫到你身上才扣血，一道环只伤一次。
function updateHurtRipples(){const p=S.p;
 S.ripples.forEach(r=>{if(r.hurt&&!r.hitDone){const d=Math.hypot(p.x-r.x,p.y-r.y);
  if(Math.abs(d-r.r)<34){r.hitDone=true;damagePlayer(r.dmg)}}});
}
