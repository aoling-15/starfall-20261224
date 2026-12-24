// 污染怪物：影子、粉眼、头顶血条，受击闪白
function drawMobs(camX,camY){
 S.mobs.forEach(m=>{const x=m.x-camX,y=m.y-camY+Math.sin(m.wob)*3;
  if(x<-70||y<-70||x>VW+70||y>VH+70)return;const s=m.sp.scale,b=BIOMES[m.biome];
  ctx.fillStyle="#0008";ctx.beginPath();ctx.ellipse(x,y+22*s,24*s,8*s,0,0,6.29);ctx.fill();
  ctx.fillStyle=m.hit>0?"#fff":(m.sp.tier>=2?"#5a1a8a":b.accent);
  ctx.beginPath();ctx.arc(x,y,24*s,0,6.29);ctx.fill();
  ctx.strokeStyle="#1a0b33";ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle="#ff2e88";ctx.beginPath();
  ctx.arc(x-8*s,y-4*s,3.4*s,0,6.29);ctx.arc(x+8*s,y-4*s,3.4*s,0,6.29);ctx.fill();
  ctx.fillStyle="#000a";ctx.fillRect(x-24*s,y-36*s,48*s,6);
  ctx.fillStyle="#b26bff";ctx.fillRect(x-24*s,y-36*s,48*s*Math.max(0,m.hp/m.maxhp),6)});
}
