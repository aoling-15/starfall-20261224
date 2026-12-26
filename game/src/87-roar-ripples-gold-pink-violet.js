// 咆哮涟漪方向性：朝玩家一侧弧段更亮更粗并带方向箭羽，远侧淡出。
// 金为净化波、粉/冰蓝为伤害环、紫为兽吼指路。
function drawRipples(camX,camY){
 const p=S.p;
 S.ripples.forEach(r=>{
  const x=r.x-camX,y=r.y-camY;
  const a=Math.max(0,1-r.r/r.max);
  if(r.gold){
   ctx.strokeStyle="rgba(255,217,119,"+(a*.9)+")";ctx.lineWidth=5;
   ctx.beginPath();ctx.arc(x,y,r.r,0,6.29);ctx.stroke();return;
  }
  if(r.hurt){
   ctx.strokeStyle=r.ice?"rgba(159,232,255,"+(a*.95)+")":"rgba(255,46,136,"+(a*.95)+")";
   ctx.lineWidth=8;ctx.beginPath();ctx.arc(x,y,r.r,0,6.29);ctx.stroke();
   ctx.strokeStyle="rgba(255,255,255,"+(a*.7)+")";ctx.lineWidth=2.5;
   ctx.beginPath();ctx.arc(x,y,r.r-7,0,6.29);ctx.stroke();return;
  }
  // 兽吼涟漪：全圈淡紫 + 朝玩家侧亮弧箭羽
  ctx.strokeStyle="rgba(201,166,255,"+(a*.32)+")";ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(x,y,r.r,0,6.29);ctx.stroke();
  const toPlayer=Math.atan2(p.y-r.y,p.x-r.x);
  ctx.strokeStyle="rgba(255,217,119,"+(a*.95)+")";ctx.lineWidth=6;
  ctx.beginPath();ctx.arc(x,y,r.r,toPlayer-.62,toPlayer+.62);ctx.stroke();
  ctx.fillStyle="rgba(255,224,102,"+(a*.95)+")";
  [-.45,0,.45].forEach(off=>{
   const aa=toPlayer+off,ax=x+Math.cos(aa)*r.r,ay=y+Math.sin(aa)*r.r;
   ctx.save();ctx.translate(ax,ay);ctx.rotate(aa);
   ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(-7,-8);ctx.lineTo(-7,8);
   ctx.closePath();ctx.fill();ctx.restore();
  });
 });
}
