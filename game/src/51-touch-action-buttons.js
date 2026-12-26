// 触屏按钮：攻击、翻滚、大招、地图一键直达，与键盘同逻辑。
document.getElementById("tAtk").onclick=attack;document.getElementById("tRoll").onclick=roll;
document.getElementById("tUlt").onclick=ult;document.getElementById("tMap").onclick=()=>toggleMap();
const tAct=document.getElementById("tAct");if(tAct)tAct.onclick=()=>interactLandmark();
