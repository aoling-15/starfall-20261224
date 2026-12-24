// 五地貌纹理：170 个确定性斑点与裂纹
// 净化后转白金，污染时紫粉交织
function drawRegionTexture(r,x,y){
  const q=rng(r.biome*99+3);
  for(let i=0;i<170;i++){const a=q()*6.28,d=Math.sqrt(q())*r.r*.94,tx=x+Math.cos(a)*d,ty=y+Math.sin(a)*d;
   if(tx<-20||ty<-20||tx>VW+20||ty>VH+20)continue;
   ctx.fillStyle=r.purified?(i%3?"#ffffff40":"#7a5a1499"):(i%3?"#b26bff55":"#ff2e8844");
   ctx.beginPath();ctx.arc(tx,ty,2+q()*6,0,6.29);ctx.fill();
   if(i%5===0){ctx.strokeStyle=r.purified?"#5a7a2a88":"#8a4dff77";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx+14-q()*28,ty+10-q()*20);ctx.stroke()}}
}
