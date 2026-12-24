// 阵亡重生：在已净化区域旁满血站起，没净化过就回世界中心南侧。
document.getElementById("bRespawn").onclick=()=>{const r=regions.find(x=>x.purified);
 S.p.x=r?r.x:CX;S.p.y=(r?r.y:CY+1500)+200;S.p.hp=S.p.maxhp;hidePanels();S.mode="play";updateHUD()};
