// 三选一强化：同轮三枚同稀有度（档位随巨兽席位攀升），只比属性不比运气。
function offerUpgrades(b){if(S.mode!=="play")return;S.mode="pick";
 const tier=Math.min(3,Math.floor(b.id/3)+(Math.random()<.3?1:0));
 const rarity=UP_RARITY[tier][0];
 document.getElementById("pickWhy").textContent="「"+b.name+"」净化，星核迸裂——本轮三枚同为「"+rarity+"」，挑一枚嵌进星刃（已拥有 "+S.ups.length+" 枚）。";
 const sameTier=UPGRADES.filter(u=>u.rarity===rarity).sort(()=>Math.random()-.5);
 const pool=sameTier.slice(0,3);
 const box=document.getElementById("choices");box.innerHTML="";
 pool.forEach((u,i)=>{const btn=document.createElement("button");btn.className="choice";
  btn.innerHTML='<span class="ic">'+u.icon+'</span><b>'+u.name+'</b><span>'+u.desc+'</span><span>稀有度 · '+u.rarity+'</span>';
  btn.onclick=()=>{applyUpgrade(u);hidePanels();S.mode="play";toast(u.icon+" 获得 "+u.name);save();updateHUD()};
  box.appendChild(btn);if(i===0)setTimeout(()=>btn.focus(),50)});
 showPanel("pPick")}
