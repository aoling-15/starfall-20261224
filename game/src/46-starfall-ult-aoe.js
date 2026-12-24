// 大招「星陨」：满充能释放全屏震波，清怪并重创范围内巨兽。
function ult(){const p=S.p;if(p.ult<100||S.mode!=="play"){if(S.mode==="play")toast("🌠 大招充能 "+Math.floor(p.ult)+"%——砍怪充能");return}
 p.ult=0;S.shake=18;burst(p.x,p.y,"#ffe066",80,560);
 [...S.mobs].forEach(m=>{if(Math.hypot(m.x-p.x,m.y-p.y)<340){m.hp-=160*S.stats.dmg;if(m.hp<=0)killMob(m)}});
 [...S.beasts].forEach(b=>{if(Math.hypot(b.x-p.x,b.y-p.y)<420&&!(b.final&&S.purified<5)){
  b.hp-=220*S.stats.dmg;float(b.x,b.y-90,"🌠 -"+Math.round(220*S.stats.dmg),"#ffe066");if(b.hp<=0)killBeast(b)}});
 tone(2093,.7,.08);toast("🌠 星陨！")}
