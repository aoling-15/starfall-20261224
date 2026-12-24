// 咆哮涟漪：金为净化、粉为受伤、紫为兽吼
function drawRipples(camX,camY){
 S.ripples.forEach(r=>{const a=Math.max(0,1-r.r/r.max);
  ctx.strokeStyle=r.gold?("rgba(255,217,119,"+(a*.9)+")"):r.hurt?("rgba(255,46,136,"+(a*.95)+")"):("rgba(201,166,255,"+(a*.75)+")");
  ctx.lineWidth=r.hurt?7:4;ctx.beginPath();ctx.arc(r.x-camX,r.y-camY,r.r,0,6.29);ctx.stroke()});
}
