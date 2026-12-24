// 5 地貌 × 4 污染阶乘法生成 20 种怪物，名字与数值全部运行时拼装。
"use strict";
const SPECIES=[]; // 5 地貌 × 4 污染阶 = 20 种
BIOMES.forEach((b,bi)=>TIERS.forEach((t,ti)=>SPECIES.push({
 id:b.id+"-"+ti, biome:bi, tier:ti, name:t.n+b.creature, hp:t.hp+bi*4, dmg:t.dmg, sp:t.sp, scale:t.scale})));
