// 数字条的源头：全部计数运行时汇总，自检断言与 window 钩子当场验真。
"use strict";
const COUNTS={beasts:BEASTS.length,upgrades:UPGRADES.length,biomes:BIOMES.length,species:SPECIES.length,
 landmarks:LANDMARKS.length,quests:QUESTS.length,ach:ACH.length,
 codex:BEASTS.length+SPECIES.length+UPGRADES.length+BIOMES.length};
const checks={beasts12:COUNTS.beasts===12,upgrades36:COUNTS.upgrades===36,species20:COUNTS.species===20,
 landmarks60:COUNTS.landmarks===60,quests48:COUNTS.quests===48,ach32:COUNTS.ach===32,
 namesUnique:new Set(BEASTS.map(b=>b.name)).size===12&&new Set(UPGRADES.map(u=>u.name)).size===36,
 finalLocked:BEASTS[11].final===true};
console.assert(Object.values(checks).every(Boolean),"STARFALL self-check",checks);
window.__starfall={COUNTS,checks};
