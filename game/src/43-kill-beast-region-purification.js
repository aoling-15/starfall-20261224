// 净化巨兽：区域变色、金色波纹扩散、区内怪物退化，五区齐净唤醒终焉。
function killBeast(b){S.beasts=S.beasts.filter(x=>x!==b);S.beastsDown.push(b.id);
 if(!S.beastHurt)S.flawless=1;
 const gain=Math.round((60+b.id*15)*S.stats.cores);S.cores+=gain;S.coresEarned+=gain;
 burst(b.x,b.y,"#ffd977",90,520);burst(b.x,b.y,"#fff3c9",50,340);S.shake=16;
 [880,1318.5,1760,2093].forEach((f,i)=>setTimeout(()=>tone(f,.6,.07),i*110));
 if(b.region>=0&&!regions[b.region].purified){const r=regions[b.region];r.purified=true;S.purified++;
  /* 净化变色爽感：金色波纹扩散 + 区域怪物退化 */
  for(let i=0;i<5;i++)S.ripples.push({x:r.x,y:r.y,r:60+i*40,max:r.r,gold:true,life:1});
  S.mobs.forEach(m=>{if(Math.hypot(m.x-r.x,m.y-r.y)<r.r&&m.sp.tier>1){
   m.sp=SPECIES[m.biome*4+1];m.hp=Math.min(m.hp,m.sp.hp)}});
  toast("🌅 "+BIOMES[b.region].name+" 净化！天气转为「"+BIOMES[b.region].wxGood+"」（"+S.purified+"/5）");
  if(S.purified===5)setTimeout(()=>toast("🌠 五区净化——中央「陨星之心·终焉」苏醒了！顺着涟漪去"),3600);
 }else toast("✦ 净化「"+b.name+"」！星核 +"+gain);
 S.route.push({x:b.x,y:b.y});save();updateHUD();
 if(b.final){document.getElementById("winTxt").textContent=
   "最终巨兽倒下，紫黑退尽。击退怪物 "+S.kills+" 只 · 星核 "+S.cores+" · 净化巨兽 "+S.beastsDown.length+"/12。无尽模式中巨兽将以更强姿态轮回苏醒。";
  showPanel("pWin");S.mode="win";return}
 setTimeout(()=>offerUpgrades(b),900)}
