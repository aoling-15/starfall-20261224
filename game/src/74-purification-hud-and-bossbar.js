// HUD：生命、星核、净化进度与当前地貌天气常驻，近身巨兽亮血条。
function updateHUD(target){const p=S.p;
 document.getElementById("hp").textContent=Math.max(0,Math.ceil(p.hp))+"/"+p.maxhp;
 document.getElementById("cores").textContent=S.cores;
 document.getElementById("pur").textContent=S.purified+"/5";
 const r=regionAt(p.x,p.y);
 document.getElementById("wx").textContent=r?BIOMES[r.biome].icon+" "+BIOMES[r.biome].name+" · "+(r.purified?BIOMES[r.biome].wxGood:BIOMES[r.biome].wxBad):"🌠 陨星之心 · 紫雾";
 const bb=document.getElementById("bossbar");
 const near=S.beasts.find(b=>b.state==="fight"&&Math.hypot(b.x-p.x,b.y-p.y)<900);
 if(near){bb.classList.add("on");
  document.getElementById("bossname").textContent="✦ "+near.name+" · 阶段 "+near.phase+" · 弱点："+near.weak;
  document.getElementById("bossfill").style.width=Math.max(0,near.hp/near.maxhp*100)+"%";
 }else bb.classList.remove("on")}
