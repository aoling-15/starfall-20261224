// 藤墙封路：棘冠星鹿的藤墙是实体障碍，玩家会被推出墙体，数秒后枯萎。
function spawnVineWall(x,y){
 S.walls.push({x,y,r:64,t:0,life:6});
 burst(x,y,"#7ac74f",16,240);
}
function updateVineWalls(dt){
 const p=S.p;
 S.walls=S.walls.filter(w=>{
  w.t+=dt;
  const dx=p.x-w.x,dy=p.y-w.y,d=Math.hypot(dx,dy);
  if(d<w.r+22&&d>1){p.x=w.x+dx/d*(w.r+22);p.y=w.y+dy/d*(w.r+22)}
  return w.t<w.life;
 });
}
function drawVineWalls(camX,camY){
 S.walls.forEach(w=>{
  const x=w.x-camX,y=w.y-camY;
  if(x<-140||y<-140||x>VW+140||y>VH+140)return;
  const fade=Math.min(1,(w.life-w.t));
  ctx.save();ctx.globalAlpha=.55+.45*fade;
  ctx.strokeStyle="#3d6b1f";ctx.lineWidth=9;
  for(let i=0;i<7;i++){
   const a=i/7*6.28+w.t*.2;
   ctx.beginPath();ctx.moveTo(x+Math.cos(a)*w.r*.25,y+Math.sin(a)*w.r*.25);
   ctx.quadraticCurveTo(x+Math.cos(a+.7)*w.r,y+Math.sin(a+.7)*w.r,
    x+Math.cos(a+1.4)*w.r*.3,y+Math.sin(a+1.4)*w.r*.3);ctx.stroke();
   ctx.fillStyle="#b26bff";
   ctx.beginPath();ctx.arc(x+Math.cos(a)*w.r*.85,y+Math.sin(a)*w.r*.85,5,0,6.29);ctx.fill();
  }
  ctx.fillStyle="#dfffc9";ctx.font="bold 12px sans-serif";ctx.textAlign="center";
  ctx.fillText("棘藤墙",x,y+4);
  ctx.restore();
 });
}
