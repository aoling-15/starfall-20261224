// 成就收尾：星核与无尽各四档，再压三枚特殊成就凑满 32。
"use strict";
[50,200,500,1000].forEach(n=>ACH.push({name:"星核"+n,desc:"累计获得 "+n+" 星核",key:"coresEarned",goal:n}));
[1,3,5,10].forEach(n=>ACH.push({name:"无尽"+n+"波",desc:"无尽模式撑过 "+n+" 波",key:"endlessWave",goal:n}));
ACH.push({name:"一刀不沾",desc:"无伤净化一只巨兽",key:"flawless",goal:1});
ACH.push({name:"横穿大陆",desc:"步行走满 20000 步距",key:"distance",goal:20000});
ACH.push({name:"图鉴收藏家",desc:"解锁 36 枚强化",key:"upgradesTaken",goal:36});
