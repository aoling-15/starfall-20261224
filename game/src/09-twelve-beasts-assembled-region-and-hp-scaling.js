// 十二巨兽正式组装：前五席绑定区域、终焉单独加血，血量攻击随席位攀升。
"use strict";
const BEASTS=BEAST_DEFS.map((d,i)=>({id:i,name:d[0],mech:d[1],weak:d[2],kind:d[3],
 region:i<5?i:-1, final:i===11, hp:520+i*180+(i===11?1600:0), dmg:16+i*2, scale:1.55+(i%4)*.22+(i===11?.8:0)}));
