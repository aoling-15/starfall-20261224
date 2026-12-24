// 刷怪节奏：出生 10 秒能砍怪，开局即刷近身怪，之后持续补怪到上限。
function updateSpawning(dt){
 S.spawnT-=dt;const cap=S.endless?14+S.wave*2:11;
 if(S.spawnT<=0&&S.mobs.length<cap){spawnMob(S.t<2);S.spawnT=S.endless?1.1:2.2}
}
