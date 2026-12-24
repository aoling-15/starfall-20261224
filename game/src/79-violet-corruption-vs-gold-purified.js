// 污染紫黑 vs 净化金色：同框一眼可读的地貌底盘
// 净化区金圈实线，污染区紫圈虚线
function drawRegionGround(r,b,x,y){
  const g=ctx.createRadialGradient(x,y,60,x,y,r.r);
  if(r.purified){g.addColorStop(0,"#f0d47a");g.addColorStop(.7,b.pure);g.addColorStop(.92,"#c9a441cc");g.addColorStop(1,"#160a3000")}
  else{g.addColorStop(0,"#4a1a7a");g.addColorStop(.7,b.ground);g.addColorStop(.92,"#3d1663cc");g.addColorStop(1,"#160a3000")}
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r.r,0,6.29);ctx.fill();
  ctx.strokeStyle=r.purified?"#ffd977":"#8a4dff";ctx.lineWidth=3;ctx.setLineDash(r.purified?[]:[14,10]);
  ctx.beginPath();ctx.arc(x,y,r.r*.97,0,6.29);ctx.stroke();ctx.setLineDash([]);
}
