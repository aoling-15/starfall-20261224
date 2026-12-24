// 5 地貌 × 12 类地标乘出 60 处地标，每处带独立种子供后续落点。
"use strict";
const LANDMARKS=[]; // 5 地貌 × 12 = 60 地标
BIOMES.forEach((b,bi)=>LANDMARK_KINDS.forEach((k,ki)=>LANDMARKS.push({
 biome:bi, name:b.name.slice(0,2)+k, kind:k, seed:bi*12+ki})));
