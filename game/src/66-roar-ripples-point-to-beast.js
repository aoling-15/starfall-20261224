// 咆哮涟漪：从目标巨兽方向扩来，越近越密，感知强化让它更勤。
function updateRoar(dt){const p=S.p;
 S.roarT-=dt;const target=activeBeast();
 if(target&&S.roarT<=0){const d=Math.hypot(target.x-p.x,target.y-p.y);
  S.ripples.push({x:target.x,y:target.y,r:40,max:Math.min(1500,d+260),gold:false,life:1});
  S.roarT=Math.max(.55,Math.min(2.4,d/900))/S.stats.sense;
  if(d<1500)tone(196,.5,.028)}
 S.ripples=S.ripples.filter(r=>{r.r+=620*dt;return r.r<r.max});
 return target;
}
