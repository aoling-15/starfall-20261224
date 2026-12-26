// 五地貌地形质感：净化侧金色草地/花/发光纹，污染侧紫黑荆棘/裂纹。
// 确定性种子散布，视口剔除；两边不再是渐变色块。
function drawRegionTexture(r,x,y){
  const q=rng(r.biome*99+3);
  for(let i=0;i<460;i++){
   const a=q()*6.28,d=Math.sqrt(q())*r.r*.95;
   const tx=x+Math.cos(a)*d,ty=y+Math.sin(a)*d;
   const sway=q()*6.28,size=7+q()*11;
   if(tx<-30||ty<-30||tx>VW+30||ty>VH+30)continue;
   if(r.purified){
    // 金色草叶三片 + 花点 + 发光纹
    ctx.strokeStyle=i%3?"#c9a441":"#7a9a3a";ctx.lineWidth=2.4;
    for(let k=-1;k<=1;k++){
     ctx.beginPath();ctx.moveTo(tx,ty);
     ctx.quadraticCurveTo(tx+k*4,ty-size*.7,tx+k*7+Math.sin(sway)*2,ty-size);ctx.stroke();
    }
    if(i%4===0){ctx.fillStyle=i%8?"#fff3c9":"#ffb3d9";
     ctx.beginPath();ctx.arc(tx+3,ty-size,3.2,0,6.29);ctx.fill()}
    if(i%9===0){ctx.strokeStyle="rgba(255,224,102,.75)";ctx.lineWidth=2;
     ctx.beginPath();ctx.arc(tx,ty,7+q()*7,sway,sway+2.2);ctx.stroke()}
   }else{
    // 紫黑荆棘尖刺 + 裂纹 + 瘴气点
    ctx.fillStyle=i%3?"#2a0f45":"#3d1663";
    ctx.beginPath();
    ctx.moveTo(tx-5,ty+4);ctx.lineTo(tx+Math.sin(sway)*4,ty-size-6);ctx.lineTo(tx+5,ty+4);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle="rgba(178,107,255,.65)";ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx+12-q()*24,ty+8-q()*16);
    ctx.lineTo(tx+20-q()*40,ty+14-q()*20);ctx.stroke();
    if(i%6===0){ctx.fillStyle="rgba(255,46,136,.5)";
     ctx.beginPath();ctx.arc(tx+4,ty-4,2.6,0,6.29);ctx.fill()}
   }
  }
}
