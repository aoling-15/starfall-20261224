// 地标到访给星核；无尽模式清完一波立刻刷下一波，波数只涨不跌。
function updateLandmarksAndWaves(){const p=S.p;
 LANDMARKS.forEach(l=>{if(!l.visited&&Math.hypot(l.x-p.x,l.y-p.y)<90){l.visited=true;
  toast("◆ 地标「"+l.name+"」");S.cores+=5;S.coresEarned+=5;updateHUD()}});
 if(S.endless&&S.mobs.length===0){S.wave++;S.endlessWave=Math.max(S.endlessWave,S.wave);
  for(let i=0;i<6+S.wave*2;i++)spawnMob(false);toast("♾ 无尽第 "+S.wave+" 波")}
}
