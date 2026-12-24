// 星骸尖刺冠：九根尖刺绕兽身缓转
function drawBeastSpikes(x,y,s,locked){
  ctx.fillStyle=locked?"#5a3d99":"#c9a6ff";
  for(let i=0;i<9;i++){const a=i/9*6.28+S.t*.15;
   ctx.save();ctx.translate(x+Math.cos(a)*48*s,y+Math.sin(a)*48*s);ctx.rotate(a);
   ctx.beginPath();ctx.moveTo(20*s,0);ctx.lineTo(0,-8*s);ctx.lineTo(0,8*s);ctx.closePath();ctx.fill();ctx.restore()}
}
