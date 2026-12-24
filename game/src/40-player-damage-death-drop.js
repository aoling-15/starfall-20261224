// 受击与死亡：护甲减伤、无敌帧免伤，倒下只掉一半星核不清档。
/* ============ 战斗 ============ */
function damagePlayer(d){const p=S.p;if(p.iframe>0||p.roll>0||S.mode!=="play")return;
 d=Math.max(1,Math.round(d*(1-S.stats.armor)));p.hp-=d;S.beastHurt=true;S.shake=8;
 burst(p.x,p.y,"#ff5a7a",10,200);tone(220,.2,.06);
 if(p.hp<=0){const lost=Math.floor(S.cores/2);S.cores-=lost;
  document.getElementById("deadTxt").textContent="你掉落了 "+lost+" 星核（保留 "+S.cores+"），净化进度与强化不清档。";
  showPanel("pDead");S.mode="dead"}}
