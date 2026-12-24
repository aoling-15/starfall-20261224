// 面板开关：地图与图鉴共用 panel 模式，点关闭钮回到 play。
function hidePanels(){document.querySelectorAll(".panel").forEach(p=>p.classList.remove("on"))}
function toggleMap(){if(S.mode==="panel"){hidePanels();S.mode="play";return}
 if(S.mode!=="play")return;S.mode="panel";drawMap();showPanel("pMap")}
function toggleCodex(){if(S.mode==="panel"){hidePanels();S.mode="play";return}
 if(S.mode!=="play")return;S.mode="panel";drawCodex();showPanel("pCodex")}
document.getElementById("bMapClose").onclick=toggleMap;
document.getElementById("bCodexClose").onclick=toggleCodex;
