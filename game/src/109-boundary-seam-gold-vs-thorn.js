// 净化/污染边界缝：已净化区朝最近污染区一侧画金色斜切缝 + 荆棘线。
// 截图里金紫斜切画面靠这条缝一眼读懂。
function drawBoundarySeams(camX,camY){
 regions.forEach(r=>{
  if(!r.purified)return;
  let near=null,nd=1e18;
  regions.forEach(o=>{
   if(o.purified||o===r)return;
   const d=Math.hypot(o.x-r.x,o.y-r.y);
   if(d<nd){nd=d;near=o}
  });
  if(!near)return;
  const a=Math.atan2(near.y-r.y,near.x-r.x);
  const cx=r.x+Math.cos(a)*r.r*.82-camX,cy=r.y+Math.sin(a)*r.r*.82-camY;
  if(cx<-700||cy<-700||cx>VW+700||cy>VH+700)return;
  const px=-Math.sin(a),py=Math.cos(a),len=620;
  ctx.save();
  ctx.strokeStyle="rgba(255,217,119,.95)";ctx.lineWidth=7;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(cx-px*len,cy-py*len);ctx.lineTo(cx+px*len,cy+py*len);ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(cx-px*len,cy-py*len);ctx.lineTo(cx+px*len,cy+py*len);ctx.stroke();
  // 缝外侧荆棘齿
  ctx.fillStyle="#3d1663";
  for(let i=-8;i<=8;i++){
   const tx=cx+px*i*68+Math.cos(a)*16,ty=cy+py*i*68+Math.sin(a)*16;
   ctx.beginPath();
   ctx.moveTo(tx-px*13,ty-py*13);
   ctx.lineTo(tx+Math.cos(a)*34,ty+Math.sin(a)*34);
   ctx.lineTo(tx+px*13,ty+py*13);
   ctx.closePath();ctx.fill();
  }
  ctx.restore();
 });
}
