// 任务卡：右上角常驻，有目标时顺涟漪猎杀
function drawQuestCard(target){
 const q=QUESTS[Math.min(S.questIdx,QUESTS.length-1)];
 ctx.fillStyle="#120826cc";const qw=Math.min(340,VW-28);
 ctx.fillRect(VW-qw-14,12,qw,52);ctx.strokeStyle="#d9a441";ctx.lineWidth=1.5;ctx.strokeRect(VW-qw-14,12,qw,52);
 ctx.fillStyle="#ffd977";ctx.font="bold 13px sans-serif";
 ctx.fillText("📜 任务 · "+q.type,VW-qw,32);
 ctx.fillStyle="#efe6ff";ctx.font="12.5px sans-serif";
 ctx.fillText(target?("顺涟漪猎杀："+target.name):q.text,VW-qw,52);
}
