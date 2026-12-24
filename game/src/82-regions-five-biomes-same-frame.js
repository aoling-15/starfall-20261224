// 五地貌同框：逐区画底盘、纹理、名牌
// 顺序与原 draw 完全一致
function drawRegions(camX,camY){
 regions.forEach(r=>{const b=BIOMES[r.biome],x=r.x-camX,y=r.y-camY;
  drawRegionGround(r,b,x,y);
  drawRegionTexture(r,x,y);
  drawRegionLabel(r,b,x,y)});
}
