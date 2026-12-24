// 击杀小怪：按阶位掉星核，金色星屑爆发并即时存档。
function killMob(m){S.mobs=S.mobs.filter(x=>x!==m);S.kills++;
 const gain=Math.round((3+m.sp.tier*3)*S.stats.cores);S.cores+=gain;S.coresEarned+=gain;
 float(m.x,m.y-60,"✦+"+gain);burst(m.x,m.y,"#ffd977",18,320);tone(1568,.3,.05);save()}
