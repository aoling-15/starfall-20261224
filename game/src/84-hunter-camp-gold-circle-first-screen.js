// 猎人营地：出生即金色净化圈，首屏一眼可读
// 圈外标注紫黑污染区方向
function drawCamp(camX,camY){
 const campX=CX-camX,campY=CY+1500-camY;
 if(campX>-700&&campY>-700&&campX<VW+700&&campY<VH+700){
  const cg=ctx.createRadialGradient(campX,campY,40,campX,campY,560);
  cg.addColorStop(0,"#f0d47a");cg.addColorStop(.6,"#a8842f");cg.addColorStop(1,"#a8842f00");
  ctx.fillStyle=cg;ctx.beginPath();ctx.arc(campX,campY,560,0,6.29);ctx.fill();
  ctx.strokeStyle="#ffd977";ctx.lineWidth=3;ctx.setLineDash([16,10]);
  ctx.beginPath();ctx.arc(campX,campY,540,0,6.29);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle="#5a3d00";ctx.font="bold 16px sans-serif";ctx.textAlign="center";
  ctx.fillText("⛺ 猎人营地 · 金色净化区",campX,campY-500);
  ctx.fillStyle="#c9a6ff";ctx.fillText("紫黑污染区 →",campX+430,campY-430)}
}
