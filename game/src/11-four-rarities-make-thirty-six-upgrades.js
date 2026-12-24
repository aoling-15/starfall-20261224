// 四档稀有度乘九属性，36 枚强化一次生成，数值与文案同步放大。
"use strict";
const UP_RARITY=[["粗糙",1],["精良",1.6],["史诗",2.4],["传说",3.6]];
const UPGRADES=[]; // 9 属性 × 4 稀有度 = 36 强化
UP_STATS.forEach(s=>UP_RARITY.forEach(r=>UPGRADES.push({
 name:r[0]+"·"+s[0], icon:s[1], stat:s[2], val:+(s[3]*r[1]).toFixed(3),
 desc:s[4].replace(/[\d.]+/,m=>(parseFloat(m)*r[1]).toFixed(m.includes(".")?2:0)), rarity:r[0]})));
