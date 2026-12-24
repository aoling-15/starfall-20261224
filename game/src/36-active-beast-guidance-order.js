// 引导顺序：区域守护 → 游荡 → 最终，第一只机制立住，涟漪永远指向当前目标。
function activeBeast(){/* 引导顺序：区域守护 → 游荡 → 最终，第一只机制立住 */
 const pool=S.beasts.filter(b=>b.region>=0).length?S.beasts.filter(b=>b.region>=0)
  :S.beasts.filter(b=>!b.final).length?S.beasts.filter(b=>!b.final):S.beasts;
 let best=null,bd=1e18;pool.forEach(b=>{if(b.final&&S.purified<5)return;
 const d=Math.hypot(b.x-S.p.x,b.y-S.p.y);if(d<bd){bd=d;best=b}});return best}
