// 飘字层：伤害与提示文字浮起淡出
function drawFloats(camX,camY){
 S.floats.forEach(f=>{ctx.globalAlpha=Math.max(0,f.life);ctx.fillStyle=f.color;
  ctx.font="bold 16px sans-serif";ctx.textAlign="center";ctx.fillText(f.txt,f.x-camX,f.y-camY)});ctx.globalAlpha=1;
}
