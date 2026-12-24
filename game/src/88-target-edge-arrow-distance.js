// 目标指引：屏幕边缘箭头加距离，兽在屏外也不迷路
function drawTargetArrow(p,target){
 if(target&&S.mode==="play"){const dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy);
  if(d>Math.min(VW,VH)/2-40){const a=Math.atan2(dy,dx);
   const ex=VW/2+Math.cos(a)*(Math.min(VW,VH)/2-56),ey=VH/2+Math.sin(a)*(Math.min(VW,VH)/2-56);
   ctx.save();ctx.translate(ex,ey);ctx.rotate(a);ctx.fillStyle="#ffb3ff";
   ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(-12,-13);ctx.lineTo(-12,13);ctx.closePath();ctx.fill();ctx.restore();
   ctx.fillStyle="#fff";ctx.font="bold 13px sans-serif";ctx.textAlign="center";
   ctx.fillText("✦ "+Math.round(d/10)+"m",ex,ey+34)}}
}
