// 玩家猎人 v2：直立金甲猎人放大 2-3 倍，长星刃 + 大金色斩击光弧。
// 头盔羽饰、披风、护甲、双腿齐全，一眼能找到主角。
function drawPlayer(p,shx,shy){
 const px=VW/2-shx,py=VH/2-shy;
 const flip=Math.cos(p.face)<0?-1:1;
 const bob=Math.sin(S.t*7)*2;
 ctx.fillStyle="#0009";ctx.beginPath();ctx.ellipse(px,py+40,30,10,0,0,6.29);ctx.fill();
 // 斩击光弧（朝向扇形大金弧）
 if(p.atk>0){
  const prog=(.28-p.atk)/.28;
  ctx.save();ctx.translate(px,py-6);
  ctx.strokeStyle="rgba(255,224,102,.95)";ctx.lineWidth=13;ctx.lineCap="round";
  ctx.beginPath();ctx.arc(0,0,104,p.face-1.25+prog*1.7,p.face-.15+prog*1.7);ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=5;
  ctx.beginPath();ctx.arc(0,0,104,p.face-1.05+prog*1.7,p.face-.3+prog*1.7);ctx.stroke();
  ctx.restore();
 }
 ctx.save();ctx.translate(px,py+bob*.4);ctx.scale(flip,1);
 if(p.roll>0)ctx.rotate((.32-p.roll)/.32*6.28*flip);
 const flash=p.iframe>0;
 // 披风
 ctx.fillStyle=flash?"#fff":"#7a1f3d";
 ctx.beginPath();ctx.moveTo(-8,-26);ctx.quadraticCurveTo(-34,-4,-28,34);
 ctx.quadraticCurveTo(-14,26,-6,34);ctx.closePath();ctx.fill();
 // 双腿
 ctx.strokeStyle=flash?"#fff":"#2a1450";ctx.lineWidth=9;ctx.lineCap="round";
 ctx.beginPath();ctx.moveTo(-4,14);ctx.lineTo(-10,38);ctx.stroke();
 ctx.beginPath();ctx.moveTo(6,14);ctx.lineTo(13,38);ctx.stroke();
 // 金甲躯干
 const g=ctx.createLinearGradient(0,-30,0,18);
 g.addColorStop(0,flash?"#ffffff":"#ffe066");g.addColorStop(1,flash?"#fff":"#c98a1f");
 ctx.fillStyle=g;ctx.strokeStyle="#5a3d00";ctx.lineWidth=2.5;
 ctx.beginPath();ctx.roundRect(-15,-30,30,46,9);ctx.fill();ctx.stroke();
 ctx.fillStyle="#ff2e88";ctx.beginPath();ctx.arc(0,-12,5,0,6.29);ctx.fill();
 // 持刃手臂 + 长星刃
 const swing=p.atk>0?(-.9+((.28-p.atk)/.28)*1.9):.45;
 ctx.save();ctx.translate(12,-20);ctx.rotate(swing);
 ctx.strokeStyle=flash?"#fff":"#e8b45a";ctx.lineWidth=8;
 ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(16,8);ctx.stroke();
 ctx.strokeStyle="#fff3c9";ctx.lineWidth=6;
 ctx.beginPath();ctx.moveTo(14,7);ctx.lineTo(66,-16);ctx.stroke();
 ctx.strokeStyle="#ffd977";ctx.lineWidth=2.5;
 ctx.beginPath();ctx.moveTo(14,7);ctx.lineTo(66,-16);ctx.stroke();
 ctx.fillStyle="#5a3d00";ctx.fillRect(8,2,10,7);
 ctx.restore();
 // 头 + 头盔羽饰
 ctx.fillStyle=flash?"#fff":"#f2c79b";
 ctx.beginPath();ctx.arc(0,-42,13,0,6.29);ctx.fill();
 ctx.strokeStyle="#5a3d00";ctx.lineWidth=2;ctx.stroke();
 ctx.fillStyle=flash?"#fff":"#d9a441";
 ctx.beginPath();ctx.arc(0,-46,14,Math.PI,6.29);ctx.fill();
 ctx.strokeStyle="#ff2e88";ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(-2,-58);ctx.quadraticCurveTo(-16,-70,-24,-60);ctx.stroke();
 ctx.fillStyle="#1a0b33";ctx.beginPath();ctx.arc(5,-42,2.4,0,6.29);ctx.fill();
 ctx.restore();
 // 脚下金圈标记主角
 ctx.strokeStyle="rgba(255,217,119,.85)";ctx.lineWidth=2.5;
 ctx.beginPath();ctx.ellipse(px,py+42,34,11,0,0,6.29);ctx.stroke();
}
