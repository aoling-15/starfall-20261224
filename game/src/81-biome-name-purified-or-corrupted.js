// 地貌名牌：图标加名称，明示已净化或污染中
function drawRegionLabel(r,b,x,y){
  ctx.fillStyle=r.purified?"#5a3d00":"#e3d0ff";ctx.font="bold 17px sans-serif";ctx.textAlign="center";
  ctx.fillText(b.icon+" "+b.name+(r.purified?" · 已净化 ✓":" · 污染中"),x,y-r.r*.97+26);
}
