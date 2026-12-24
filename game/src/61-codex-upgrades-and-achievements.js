// 图鉴格子：已拿的星核强化与已达成的成就高亮，成就带实时进度。
function codexUpgradeCells(){
 return UPGRADES.map(u=>'<div class="cell'+(S.ups.includes(u.name)?" done":"")+'"><b>'+u.icon+" "+u.name+'</b>'+u.desc+'</div>').join("");
}
function codexAchievementCells(){
 return ACH.map(a=>{const v=a.key.startsWith("beast")?(S.beastsDown.includes(+a.key.slice(5))?1:0):(S[a.key]||0);
  return '<div class="cell'+(v>=a.goal?" done":"")+'"><b>'+(v>=a.goal?"🏅 ":"○ ")+a.name+'</b>'+a.desc+'（'+Math.min(Math.floor(v),a.goal)+'/'+a.goal+'）</div>'}).join("");
}
