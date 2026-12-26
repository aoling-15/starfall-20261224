// 地标靠近亮互动提示（E 互动给奖励）；无尽模式清完一波刷下一波。
function updateLandmarksAndWaves(){const p=S.p;
 let best=null,bd=1e18;
 LANDMARKS.forEach(l=>{const d=Math.hypot(l.x-p.x,l.y-p.y);
  if(d<bd){bd=d;best=l}});
 S.nearLandmark=bd<125?best:null;
 if(S.endless&&S.mobs.length===0){S.wave++;S.endlessWave=Math.max(S.endlessWave,S.wave);
  for(let i=0;i<6+S.wave*2;i++)spawnMob(false);toast("♾ 无尽第 "+S.wave+" 波")}
}
