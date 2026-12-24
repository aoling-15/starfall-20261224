// 成就系统开篇：四档击退里程碑加五区净化进度，长线目标先立住。
"use strict";
const ACH=[]; // 32 成就（4 击退 + 5 净化 + 12 猎手 + 4 星核 + 4 无尽 + 3 特殊）
[["初刃",1],["小试星锋",10],["百兽斩",100],["千兽猎手",500]].forEach(a=>ACH.push({name:a[0],desc:"累计击退 "+a[1]+" 只怪物",key:"kills",goal:a[1]}));
[1,2,3,4,5].forEach(n=>ACH.push({name:"净化"+n+"区",desc:"净化 "+n+" 个区域",key:"purified",goal:n}));
