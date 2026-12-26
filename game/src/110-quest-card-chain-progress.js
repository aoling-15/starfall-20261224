// 任务卡 v2：任务链进度 + 当前环文本 + 目标距离，右上角常驻。
function drawQuestCardV2(target){
 const q=currentQuest();
 const qw=Math.min(360,VW-28),x=VW-qw-14;
 ctx.fillStyle="#120826d9";ctx.strokeStyle="#d9a441";ctx.lineWidth=1.5;
 ctx.beginPath();ctx.roundRect(x,12,qw,58,10);ctx.fill();ctx.stroke();
 ctx.fillStyle="#ffd977";ctx.font="bold 13px sans-serif";ctx.textAlign="left";
 ctx.fillText("📜 任务链 "+Math.min(S.questIdx+1,QUESTS.length)+"/"+QUESTS.length+" · "+q.type,x+14,34);
 const pos=questTargetPos();
 const dist=pos?Math.round(Math.hypot(pos.x-S.p.x,pos.y-S.p.y)/10):null;
 ctx.fillStyle="#efe6ff";ctx.font="12.5px sans-serif";
 ctx.fillText(q.text+(dist!=null?" · "+dist+"m":""),x+14,56);
}
