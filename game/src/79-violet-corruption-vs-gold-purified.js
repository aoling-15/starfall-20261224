// 污染紫黑 vs 净化金色：净化侧真金（亮金心→金草地），污染侧深紫黑。
function drawRegionGround(r,b,x,y){
  const g=ctx.createRadialGradient(x,y,60,x,y,r.r);
  if(r.purified){
   g.addColorStop(0,"#ffe9a0");g.addColorStop(.55,"#e8c25a");
   g.addColorStop(.85,b.pure);g.addColorStop(.96,"#c98a1fdd");g.addColorStop(1,"#c98a1f00");
  }else{
   g.addColorStop(0,"#4a1a7a");g.addColorStop(.6,b.ground);
   g.addColorStop(.92,"#3d1663dd");g.addColorStop(1,"#160a3000");
  }
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r.r,0,6.29);ctx.fill();
  ctx.strokeStyle=r.purified?"#ffd977":"#8a4dff";ctx.lineWidth=3;
  ctx.setLineDash(r.purified?[]:[14,10]);
  ctx.beginPath();ctx.arc(x,y,r.r*.97,0,6.29);ctx.stroke();ctx.setLineDash([]);
}
