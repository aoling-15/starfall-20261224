// 全图鉴一页看全：巨兽、怪物、星核强化、成就四段，计数实时取 COUNTS。
function drawCodex(){const el=document.getElementById("codexBody");
 const beastCells=codexBeastCells();
 const spCells=codexSpeciesCells();
 const upCells=codexUpgradeCells();
 const achCells=codexAchievementCells();
 el.innerHTML="<h3>✦ "+COUNTS.beasts+" 星骸巨兽</h3><div class='grid'>"+beastCells+"</div>"+
  "<h3>👾 "+COUNTS.species+" 怪物（"+COUNTS.biomes+" 地貌 × 4 污染阶）</h3><div class='grid'>"+spCells+"</div>"+
  "<h3>✨ "+COUNTS.upgrades+" 星核强化</h3><div class='grid'>"+upCells+"</div>"+
  "<h3>🏅 "+COUNTS.ach+" 成就</h3><div class='grid'>"+achCells+"</div>"}
