// 中央陨星坑：净化五区才苏醒的陨星之心
function drawCrater(camX,camY){
 ctx.beginPath();ctx.arc(CX-camX,CY-camY,430,0,6.29);
 ctx.fillStyle=S.purified>=5?"#4a1a4a":"#241040";ctx.fill();
 ctx.strokeStyle="#ff2e88";ctx.lineWidth=3;ctx.stroke();
 ctx.fillStyle="#ffb3ff";ctx.font="bold 16px sans-serif";ctx.textAlign="center";
 ctx.fillText(S.purified>=5?"🌠 陨星之心 · 已苏醒":"🔒 陨星之心（净化 5 区解锁）",CX-camX,CY-camY-448);
}
