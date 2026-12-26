// 巨兽头颅：吻部、獠牙、粉眼；名牌与阶段点、弱点提示。
function drawBeastFace(b,x,y,s,locked){
  if(b.buried>0){
   ctx.fillStyle="#fff";ctx.font="bold 15px sans-serif";ctx.textAlign="center";
   ctx.fillText("✦ "+b.name+"（钻地中）",x,y-56*s);return;
  }
  const flash=b.hit>0;
  ctx.save();ctx.translate(x,y);
  ctx.scale(Math.cos(b.face||0)<0?-1:1,1);
  // 头颅
  const g=ctx.createRadialGradient(48*s,-26*s,4,54*s,-18*s,30*s);
  g.addColorStop(0,flash?"#ffffff":"#9a5cff");g.addColorStop(1,locked?"#2a1450":"#3d0a5e");
  ctx.fillStyle=g;ctx.strokeStyle=locked?"#7b5cc9":"#ffb3ff";ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(54*s,-18*s,27*s,22*s,.15,0,6.29);ctx.fill();ctx.stroke();
  // 吻部与獠牙
  ctx.fillStyle=flash?"#fff":locked?"#3d2a6b":"#5a1a8a";
  ctx.beginPath();ctx.ellipse(76*s,-8*s,16*s,11*s,.25,0,6.29);ctx.fill();ctx.stroke();
  ctx.fillStyle="#fff";
  [64,74,84].forEach(tx=>{
   ctx.beginPath();ctx.moveTo(tx*s,0);ctx.lineTo((tx+4)*s,11*s);ctx.lineTo((tx+8)*s,0);
   ctx.closePath();ctx.fill();
  });
  ctx.fillStyle="#ff2e88";ctx.beginPath();ctx.arc(88*s,-14*s,3*s,0,6.29);ctx.fill();
  // 眼睛
  ctx.fillStyle="#ff2e88";ctx.beginPath();ctx.arc(56*s,-26*s,5*s,0,6.29);ctx.fill();
  ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(57.5*s,-27.5*s,1.8*s,0,6.29);ctx.fill();
  ctx.restore();
  // 名牌 + 阶段点
  ctx.fillStyle="#fff";ctx.font="bold 15px sans-serif";ctx.textAlign="center";
  ctx.shadowColor="#000";ctx.shadowBlur=6;
  ctx.fillText((locked?"🔒 ":"✦ ")+b.name,x,y-78*s);
  ctx.shadowBlur=0;
  for(let i=0;i<3;i++){
   ctx.fillStyle=i<b.phase?"#ff2e88":"#ffffff44";
   ctx.beginPath();ctx.arc(x-16+i*16,y-62*s,4.5,0,6.29);ctx.fill();
  }
  if(b.state!=="fight"&&!locked){
   ctx.fillStyle="#e3d0ff";ctx.font="12.5px sans-serif";
   ctx.fillText(b.mech,x,y+84*s);
  }
}
