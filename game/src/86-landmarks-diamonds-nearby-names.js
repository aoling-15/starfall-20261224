// 地标 v2：石碑/灯塔剪影，互动过变金，靠近亮圈与名字。
function drawLandmarks(p,camX,camY){
 LANDMARKS.forEach(l=>{
  const x=l.x-camX,y=l.y-camY;
  if(x<-80||y<-80||x>VW+80||y>VH+80)return;
  const near=S.nearLandmark===l;
  ctx.fillStyle="#0008";ctx.beginPath();ctx.ellipse(x,y+18,20,6,0,0,6.29);ctx.fill();
  if(near){
   ctx.strokeStyle="#ffd977";ctx.lineWidth=3;
   ctx.beginPath();ctx.ellipse(x,y+18,34+Math.sin(S.t*5)*4,12,0,0,6.29);ctx.stroke();
  }
  // 石碑主体
  ctx.fillStyle=l.done?"#d9a441":"#8a7aa8";
  ctx.strokeStyle=l.done?"#ffe066":"#e3d0ff";ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(x-11,y+18);ctx.lineTo(x-8,y-22);
  ctx.quadraticCurveTo(x,y-32,x+8,y-22);ctx.lineTo(x+11,y+18);ctx.closePath();
  ctx.fill();ctx.stroke();
  ctx.fillStyle=l.done?"#fff3c9":"#c9a6ff";
  ctx.font="bold 13px sans-serif";ctx.textAlign="center";
  ctx.fillText(l.done?"✓":"◆",x,y-2);
  if(Math.hypot(l.x-p.x,l.y-p.y)<460){
   ctx.fillStyle="#fff";ctx.font="bold 12px sans-serif";
   ctx.shadowColor="#000";ctx.shadowBlur=5;
   ctx.fillText(l.name,x,y-40);ctx.shadowBlur=0;
  }
 });
}
