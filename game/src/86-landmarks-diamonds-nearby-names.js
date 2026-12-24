// 地标菱形点：到访变金，靠近才显名字
function drawLandmarks(p,camX,camY){
 LANDMARKS.forEach(l=>{const x=l.x-camX,y=l.y-camY;if(x<-60||y<-60||x>VW+60||y>VH+60)return;
  ctx.fillStyle=l.visited?"#ffe066":"#ffffffbb";ctx.save();ctx.translate(x,y);ctx.rotate(.78);
  ctx.fillRect(-7,-7,14,14);ctx.restore();
  if(Math.hypot(l.x-p.x,l.y-p.y)<420){ctx.fillStyle="#fff";ctx.font="12px sans-serif";ctx.textAlign="center";
   ctx.fillText(l.name,x,y-16)}});
}
