// 巨兽背刺与头角：沿脊背一排尖刺，头顶双角向后弯。
function drawBeastSpikes(b,x,y,s,locked){
  if(b.buried>0)return;
  ctx.save();ctx.translate(x,y);
  ctx.scale(Math.cos(b.face||0)<0?-1:1,1);
  ctx.fillStyle=locked?"#5a3d99":"#c9a6ff";
  for(let i=0;i<6;i++){
   const bx=(-40+i*15)*s,by=(-34+Math.abs(i-2.5)*4)*s,h=(22-Math.abs(i-2.5)*3)*s;
   ctx.beginPath();ctx.moveTo(bx-7*s,by+8*s);ctx.lineTo(bx+3*s,by-h);ctx.lineTo(bx+9*s,by+8*s);
   ctx.closePath();ctx.fill();
  }
  // 双角
  ctx.strokeStyle=locked?"#7b5cc9":"#e3d0ff";ctx.lineWidth=6*s;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(46*s,-40*s);
  ctx.quadraticCurveTo(30*s,-66*s,8*s,-70*s);ctx.stroke();
  ctx.beginPath();ctx.moveTo(58*s,-36*s);
  ctx.quadraticCurveTo(48*s,-60*s,30*s,-66*s);ctx.stroke();
  ctx.restore();
}
