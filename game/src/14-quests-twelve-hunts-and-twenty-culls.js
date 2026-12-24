// 任务表上半：12 条巨兽猎杀令加 20 条物种清剿令，目标全自动生成。
"use strict";
const QUESTS=[]; // 12 猎杀 + 20 清剿 + 16 巡游 = 48 任务
BEASTS.forEach(b=>QUESTS.push({type:"猎杀",text:"净化「"+b.name+"」"}));
SPECIES.forEach(s=>QUESTS.push({type:"清剿",text:"击退 3 只"+s.name}));
