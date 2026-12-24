// 继续游戏：读档后按已净化区域校准进度，再回到猎场。
// 没有存档也不卡住，一句提示把玩家送回出发按钮。
document.getElementById("bContinue").onclick=()=>{if(load()){regions.forEach(r=>{if(r.purified)S.purified=Math.max(S.purified,regions.filter(x=>x.purified).length)});
 startGame(false);toast("💾 存档已载入 · 净化 "+S.purified+"/5")}else toast("还没有存档——先提刃出发")};
