// 三选一强化：每净化一只巨兽，从强化池随机抽三枚嵌进星刃。
function offerUpgrades(b){if(S.mode!=="play")return;S.mode="pick";
 document.getElementById("pickWhy").textContent="「"+b.name+"」净化，星核迸裂——挑一枚嵌进星刃（已拥有 "+S.ups.length+" 枚）。";
 const pool=[...UPGRADES].sort(()=>Math.random()-.5).slice(0,3);
 const box=document.getElementById("choices");box.innerHTML="";
 pool.forEach((u,i)=>{const btn=document.createElement("button");btn.className="choice";
  btn.innerHTML='<span class="ic">'+u.icon+'</span><b>'+u.name+'</b><span>'+u.desc+'</span><span>稀有度 · '+u.rarity+'</span>';
  btn.onclick=()=>{applyUpgrade(u);hidePanels();S.mode="play";toast(u.icon+" 获得 "+u.name);save();updateHUD()};
  box.appendChild(btn);if(i===0)setTimeout(()=>btn.focus(),50)});
 showPanel("pPick")}
