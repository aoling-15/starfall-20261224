// 全部星骸巨兽：屏外剔除后逐只画本体、尖刺、面孔
function drawBeasts(camX,camY){
 S.beasts.forEach(b=>{const x=b.x-camX,y=b.y-camY;if(x<-260||y<-260||x>VW+260||y>VH+260)return;
  const s=b.scale,locked=b.final&&S.purified<5;
  drawBeastBody(b,x,y,s,locked);
  drawBeastSpikes(x,y,s,locked);
  drawBeastFace(b,x,y,s,locked)});
}
