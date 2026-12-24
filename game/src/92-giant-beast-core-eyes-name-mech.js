// 巨兽金核粉眼与名牌：未开战时明示打法机制
function drawBeastFace(b,x,y,s,locked){
  ctx.fillStyle="#ffd977";ctx.beginPath();ctx.arc(x,y,11*s,0,6.29);ctx.fill();
  ctx.fillStyle="#ff2e88";ctx.beginPath();
  ctx.arc(x-17*s,y-14*s,5*s,0,6.29);ctx.arc(x+17*s,y-14*s,5*s,0,6.29);ctx.fill();
  ctx.fillStyle="#fff";ctx.font="bold 15px sans-serif";ctx.textAlign="center";
  ctx.fillText((locked?"🔒 ":"✦ ")+b.name,x,y-62*s);
  if(b.state!=="fight"&&!locked){ctx.fillStyle="#e3d0ff";ctx.font="12.5px sans-serif";
   ctx.fillText(b.mech,x,y+72*s)}
}
