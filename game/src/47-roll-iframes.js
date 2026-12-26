// 翻滚无敌帧：0.42 秒免伤穿身而过，冷却受强化缩减。
function roll(){const p=S.p;if(p.rollCd>0||S.mode!=="play")return;
 p.roll=.32;p.iframe=.42;p.rollCd=.9*S.stats.rollcd;S.rolled=true;tone(1046.5,.15,.035)}
