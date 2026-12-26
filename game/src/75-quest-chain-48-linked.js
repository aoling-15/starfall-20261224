// 48 任务串成链：完成一环自动接下一环并指路，任务卡显示链进度。
function currentQuest(){return QUESTS[Math.min(S.questIdx,QUESTS.length-1)]}
function questTargetPos(){
 const q=currentQuest();if(!q)return null;
 if(q.type==="猎杀"){const b=S.beasts.find(x=>x.id===q.ref);return b?{x:b.x,y:b.y,name:b.name}:null}
 if(q.type==="巡游"){const l=LANDMARKS[q.ref];return l?{x:l.x,y:l.y,name:l.name}:null}
 const m=S.mobs[0];return m?{x:m.x,y:m.y,name:SPECIES[q.ref].name}:null;
}
function questDone(q){
 if(q.type==="猎杀")return S.beastsDown.includes(q.ref);
 if(q.type==="巡游")return !!(LANDMARKS[q.ref]&&LANDMARKS[q.ref].done);
 return S.kills-S.questBase>=3;
}
function checkQuestChain(){
 let guard=0;
 while(S.questIdx<QUESTS.length&&questDone(currentQuest())&&guard++<6){
  const q=currentQuest();
  S.cores+=10;S.coresEarned+=10;
  S.questIdx++;S.questBase=S.kills;
  if(S.questIdx<QUESTS.length)
   toast("📜 任务链 "+S.questIdx+"/"+QUESTS.length+" 完成「"+q.text+"」→ 下一环："+currentQuest().text);
  else toast("📜 48 任务链全部完成！星核 +10");
  tone(1760,.5,.05);save();
 }
}
