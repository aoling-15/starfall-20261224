// 星骸巨兽本体：锁定暗紫、苏醒亮边、受击闪白
function drawBeastBody(b,x,y,s,locked){
  ctx.fillStyle="#0009";ctx.beginPath();ctx.ellipse(x,y+34*s,44*s,13*s,0,0,6.29);ctx.fill();
  const g=ctx.createRadialGradient(x-14*s,y-18*s,8,x,y,52*s);
  g.addColorStop(0,b.hit>0?"#ffffff":"#8a4dff");g.addColorStop(1,locked?"#2a1450":"#3d0a5e");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,50*s,0,6.29);ctx.fill();
  ctx.strokeStyle=locked?"#7b5cc9":"#ffb3ff";ctx.lineWidth=4;ctx.stroke();
}
