// 全部星骸巨兽：种类特征、躯干、背刺、头颅依次画，减速领域带光圈。
function drawBeasts(camX,camY){
 S.beasts.forEach(b=>{
  const x=b.x-camX,y=b.y-camY;
  if(x<-320||y<-320||x>VW+320||y>VH+320)return;
  const s=b.scale,locked=b.final&&S.purified<5;
  if(b.kind==="slow"&&b.state==="fight"){
   ctx.fillStyle="rgba(120,90,255,.14)";ctx.strokeStyle="rgba(178,107,255,.6)";
   ctx.lineWidth=2.5;ctx.setLineDash([10,8]);
   ctx.beginPath();ctx.arc(x,y,340,0,6.29);ctx.fill();ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle="#c9a6ff";ctx.font="bold 12px sans-serif";ctx.textAlign="center";
   ctx.fillText("🪼 迟滞领域",x,y-348);
  }
  drawBeastKindFeature(b,x,y,s,locked);
  drawBeastBody(b,x,y,s,locked);
  drawBeastSpikes(b,x,y,s,locked);
  drawBeastFace(b,x,y,s,locked);
 });
}
