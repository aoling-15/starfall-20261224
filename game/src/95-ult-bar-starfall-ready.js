// 大招条：满格变金，提示 Q 星陨就绪
function drawUltBar(p){
 ctx.fillStyle="#000a";ctx.fillRect(14,VH-40,190,15);
 ctx.fillStyle=p.ult>=100?"#ffe066":"#b26bff";ctx.fillRect(14,VH-40,190*p.ult/100,15);
 ctx.fillStyle="#fff";ctx.font="bold 11.5px sans-serif";ctx.textAlign="left";
 ctx.fillText(p.ult>=100?"🌠 Q 星陨就绪！":"🌠 大招 "+Math.floor(p.ult)+"%",18,VH-28);
}
