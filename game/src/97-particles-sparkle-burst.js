// 粒子层：命中与净化的星屑迸溅
function drawParticles(camX,camY){
 S.parts.forEach(q2=>{ctx.globalAlpha=Math.max(0,q2.life);ctx.fillStyle=q2.color;
  ctx.beginPath();ctx.arc(q2.x-camX,q2.y-camY,q2.r,0,6.29);ctx.fill()});ctx.globalAlpha=1;
}
