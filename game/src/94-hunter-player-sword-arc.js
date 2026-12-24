// 玩家猎人：金身、挥剑弧光、无敌闪白
function drawPlayer(p,shx,shy){
 const px=VW/2-shx,py=VH/2-shy;
 ctx.fillStyle="#0008";ctx.beginPath();ctx.ellipse(px,py+24,22,8,0,0,6.29);ctx.fill();
 ctx.save();ctx.translate(px,py);ctx.rotate(p.face);
 if(p.atk>0){ctx.strokeStyle="#ffe066";ctx.lineWidth=7;ctx.beginPath();
  ctx.arc(0,0,86,-1.1+(.28-p.atk)*7,-.2+(.28-p.atk)*7);ctx.stroke()}
 ctx.fillStyle=p.iframe>0?"#ffffff":"#ffd977";ctx.beginPath();ctx.arc(0,0,19,0,6.29);ctx.fill();
 ctx.strokeStyle="#5a3d00";ctx.lineWidth=3;ctx.stroke();
 ctx.fillStyle="#2a1450";ctx.beginPath();ctx.arc(4,0,11,0,6.29);ctx.fill();
 ctx.strokeStyle="#fff3c9";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(14,10);ctx.lineTo(46,26);ctx.stroke();
 ctx.restore();
}
