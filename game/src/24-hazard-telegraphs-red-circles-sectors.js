// 红圈/扇形预警系统：巨兽招式先亮预警、延迟落点，翻滚无敌帧可穿。
// 所有巨兽机制共用这一套 telegraph，截图里红圈就是可读的危险信号。
function spawnHazard(x,y,r,delay,dmg,kind,angle,arc){
 S.hazards.push({x,y,r,t:0,delay,dmg,kind:kind||"circle",angle:angle||0,arc:arc||0,done:false});
}
function hazardHitsPlayer(h){
 const p=S.p,d=Math.hypot(p.x-h.x,p.y-h.y);
 if(d>h.r)return false;
 if(h.kind==="sector"){
  let da=Math.atan2(p.y-h.y,p.x-h.x)-h.angle;
  while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;
  return Math.abs(da)<h.arc/2;
 }
 return true;
}
function updateHazards(dt){
 S.hazards=S.hazards.filter(h=>{
  h.t+=dt;
  if(!h.done&&h.t>=h.delay){
   h.done=true;S.shake=Math.max(S.shake,7);
   burst(h.x,h.y,"#ff2e88",22,360);burst(h.x,h.y,"#ffd977",12,260);
   tone(880,.25,.05);
   if(hazardHitsPlayer(h))damagePlayer(h.dmg);
  }
  return h.t<h.delay+.28;
 });
}
function drawHazards(camX,camY){
 S.hazards.forEach(h=>{
  const x=h.x-camX,y=h.y-camY;
  if(x<-h.r-40||y<-h.r-40||x>VW+h.r+40||y>VH+h.r+40)return;
  const frac=Math.max(0,Math.min(1,h.t/h.delay));
  ctx.save();
  ctx.fillStyle="rgba(255,46,136,.20)";ctx.strokeStyle="#ff2e88";ctx.lineWidth=3;
  ctx.beginPath();
  if(h.kind==="sector"){ctx.moveTo(x,y);ctx.arc(x,y,h.r,h.angle-h.arc/2,h.angle+h.arc/2);ctx.closePath()}
  else ctx.arc(x,y,h.r,0,6.29);
  ctx.fill();ctx.stroke();
  ctx.fillStyle="rgba(255,46,136,.38)";ctx.beginPath();
  if(h.kind==="sector"){ctx.moveTo(x,y);ctx.arc(x,y,h.r*frac,h.angle-h.arc/2,h.angle+h.arc/2);ctx.closePath()}
  else ctx.arc(x,y,h.r*frac,0,6.29);
  ctx.fill();
  ctx.fillStyle="#fff";ctx.font="bold 15px sans-serif";ctx.textAlign="center";
  ctx.fillText("⚠",x,y+5);
  ctx.restore();
 });
}
