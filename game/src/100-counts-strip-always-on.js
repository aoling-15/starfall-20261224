// 数字条常驻：巨兽、强化、怪物、地标、任务、成就、图鉴全量
// 游戏内与开始屏两处同文案
function countsText(){return "✦ <b>"+COUNTS.beasts+"</b> 星骸巨兽 · ✨ <b>"+COUNTS.upgrades+"</b> 星核强化 · 👾 <b>"+
 COUNTS.species+"</b> 怪物（"+COUNTS.biomes+" 地貌 × 4 污染阶）· ◆ <b>"+COUNTS.landmarks+"</b> 地标 · 📜 <b>"+
 COUNTS.quests+"</b> 任务 · 🏅 <b>"+COUNTS.ach+"</b> 成就 · 📖 <b>"+COUNTS.codex+"</b> 图鉴 · ♾ 无尽模式"}
document.getElementById("counts").innerHTML=countsText();
document.getElementById("startCounts").innerHTML=countsText();
