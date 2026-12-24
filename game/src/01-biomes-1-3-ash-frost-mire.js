// 五大地貌开场三席：灰烬、霜语、紫雾——各自带天气、配色与原生怪。
// 地貌表是全游戏的根：物种、地标、区域都从这里乘法长出来。
"use strict";
/* ============ 数据表（数字全部运行时计算） ============ */
const BIOMES=[
 {id:"ash", name:"灰烬荒原", icon:"🌋", ground:"#3a2438", pure:"#8a6a3a", accent:"#ff7a45", wxBad:"灰烬雨", wxGood:"暖阳", creature:"灰烬鬣狗"},
 {id:"frost",name:"霜语苔原", icon:"❄️", ground:"#26304d", pure:"#7fa8a0", accent:"#9fe8ff", wxBad:"极光暴雪", wxGood:"晴空微风", creature:"霜语雪枭"},
 {id:"mire", name:"紫雾沼泽", icon:"🐸", ground:"#2c2140", pure:"#5f8a4a", accent:"#b26bff", wxBad:"紫雾瘴气", wxGood:"荷香细雨", creature:"沼泽巨蛙"},
];
