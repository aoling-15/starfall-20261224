// 星骸巨兽剪影 v2：躯干、四肢利爪、长尾——不再是太阳/病毒图标。
// 本地坐标朝 +x，由 drawBeasts 按朝向翻转。
function drawBeastBody(b,x,y,s,locked){
  const flash=b.hit>0;
  ctx.fillStyle="#0009";ctx.beginPath();
  ctx.ellipse(x,y+52*s,62*s,15*s,0,0,6.29);ctx.fill();
  ctx.save();ctx.translate(x,y);
  ctx.scale(Math.cos(b.face||0)<0?-1:1,1);
  if(b.buried>0){
   // 钻地中：只露背鳍与沙丘
   ctx.fillStyle="#8a6a3a";ctx.beginPath();ctx.ellipse(0,34*s,58*s,20*s,0,Math.PI,6.29);ctx.fill();
   ctx.fillStyle="#c9a6ff";ctx.beginPath();
   ctx.moveTo(-8*s,26*s);ctx.lineTo(6*s,-16*s);ctx.lineTo(20*s,26*s);ctx.closePath();ctx.fill();
   ctx.restore();return;
  }
  // 长尾（带尾刺）
  ctx.strokeStyle=flash?"#fff":locked?"#3d2a6b":"#5a2a8a";ctx.lineWidth=13*s;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(-46*s,6*s);
  ctx.quadraticCurveTo(-88*s,-6*s,-102*s,-38*s+Math.sin(S.t*3+b.id)*6*s);ctx.stroke();
  ctx.fillStyle=locked?"#7b5cc9":"#ffb3ff";
  ctx.beginPath();ctx.moveTo(-102*s,-52*s);ctx.lineTo(-88*s,-28*s);ctx.lineTo(-114*s,-26*s);
  ctx.closePath();ctx.fill();
  // 四肢 + 利爪
  ctx.strokeStyle=flash?"#fff":locked?"#2a1450":"#3d0a5e";ctx.lineWidth=15*s;
  [[-34,26,-42,54],[-12,32,-16,58],[22,32,18,58],[42,24,50,52]].forEach(L=>{
   ctx.beginPath();ctx.moveTo(L[0]*s,L[1]*s);ctx.lineTo(L[2]*s,L[3]*s);ctx.stroke();
   ctx.strokeStyle="#e8dcff";ctx.lineWidth=3.4*s;
   [-7,0,7].forEach(off=>{
    ctx.beginPath();ctx.moveTo(L[2]*s+off*s*.6,L[3]*s);
    ctx.lineTo(L[2]*s+off*s,L[3]*s+10*s);ctx.stroke();
   });
   ctx.strokeStyle=flash?"#fff":locked?"#2a1450":"#3d0a5e";ctx.lineWidth=15*s;
  });
  // 躯干
  const g=ctx.createRadialGradient(-14*s,-20*s,8*s,0,0,64*s);
  g.addColorStop(0,flash?"#ffffff":"#8a4dff");
  g.addColorStop(.65,locked?"#3d2a6b":"#5a1a8a");
  g.addColorStop(1,locked?"#241040":"#2a0a45");
  ctx.fillStyle=g;ctx.strokeStyle=locked?"#7b5cc9":"#ffb3ff";ctx.lineWidth=3.4;
  ctx.beginPath();ctx.ellipse(0,0,58*s,42*s,-.06,0,6.29);ctx.fill();ctx.stroke();
  // 腹部星核弱点（金光脉动）
  const pulse=1+Math.sin(S.t*5+b.id)*.18;
  const cg=ctx.createRadialGradient(16*s,20*s,2,16*s,20*s,20*s*pulse);
  cg.addColorStop(0,"#fff3c9");cg.addColorStop(.55,"#ffd977");cg.addColorStop(1,"rgba(255,170,0,0)");
  ctx.fillStyle=cg;ctx.beginPath();ctx.arc(16*s,20*s,20*s*pulse,0,6.29);ctx.fill();
  ctx.fillStyle="#ffe066";ctx.strokeStyle="#fff";ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(16*s,20*s,9*s,0,6.29);ctx.fill();ctx.stroke();
  ctx.restore();
}
