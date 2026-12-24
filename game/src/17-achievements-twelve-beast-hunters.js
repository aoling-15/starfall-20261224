// 十二巨兽一人一枚猎手成就，净化名单与成就墙一一对应。
"use strict";
BEASTS.forEach(b=>ACH.push({name:"猎手·"+b.name.split("·")[1],desc:"净化 "+b.name,key:"beast"+b.id,goal:1}));
