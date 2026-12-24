// 刷怪：五生态四阶物种环绕玩家生成，净化区只出低阶弱怪。
function spawnMob(nearPlayer){const p=S.p;const a=Math.random()*6.28,d=nearPlayer?260+Math.random()*220:520+Math.random()*260;
 const x=Math.max(60,Math.min(W-60,p.x+Math.cos(a)*d)),y=Math.max(60,Math.min(H-60,p.y+Math.sin(a)*d));
 const r=regionAt(x,y),bi=r?r.biome:Math.floor(Math.random()*5);
 const maxTier=r&&r.purified?1:3,ti=Math.min(maxTier,Math.floor(Math.random()*4));
 const sp=SPECIES[bi*4+ti];
 S.mobs.push({x,y,hp:sp.hp,maxhp:sp.hp,sp,biome:bi,vx:0,vy:0,hit:0,atkCd:0,wob:Math.random()*6.28})}
