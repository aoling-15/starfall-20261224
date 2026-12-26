// 目标边缘箭头 v2：带巨兽名字与距离，屏外也不迷路（覆盖旧 drawTargetArrow）。
function drawTargetArrowV2(p,target){
 if(!target||S.mode!=="play")return;
 const dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy);
 if(Math.abs(dx)<VW/2-50&&Math.abs(dy)<VH/2-40)return; // 屏内不画箭头
 const a=Math.atan2(dy,dx);
 const ex=VW/2+Math.cos(a)*(Math.min(VW,VH)/2-64);
 const ey=VH/2+Math.sin(a)*(Math.min(VW,VH)/2-64);
 ctx.save();ctx.translate(ex,ey);ctx.rotate(a);
 ctx.fillStyle="#ffd977";ctx.strokeStyle="#5a3d00";ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(-14,-15);ctx.lineTo(-6,0);ctx.lineTo(-14,15);
 ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 ctx.fillStyle="#120826cc";ctx.strokeStyle="#d9a441";ctx.lineWidth=1.2;
 ctx.font="bold 12px sans-serif";ctx.textAlign="center";
 const label="✦ "+target.name+" · "+Math.round(d/10)+"m";
 const w=ctx.measureText(label).width+20;
 ctx.beginPath();ctx.roundRect(ex-w/2,ey+22,w,24,12);ctx.fill();ctx.stroke();
 ctx.fillStyle="#ffe9b0";ctx.fillText(label,ex,ey+38);
}
