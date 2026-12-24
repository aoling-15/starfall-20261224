// 虚拟摇杆：触屏拖动方向移动，松手自动回中。
const stick=document.getElementById("stick"),nub=document.getElementById("nub");
stick.addEventListener("pointerdown",e=>{joy.on=true;stick.setPointerCapture(e.pointerId)});
stick.addEventListener("pointermove",e=>{if(!joy.on)return;const r=stick.getBoundingClientRect();
 let dx=e.clientX-r.left-59,dy=e.clientY-r.top-59;const d=Math.hypot(dx,dy);
 if(d>42){dx*=42/d;dy*=42/d}joy.x=dx/42;joy.y=dy/42;nub.style.left=34+dx+"px";nub.style.top=34+dy+"px"});
const joyEnd=()=>{joy.on=false;joy.x=joy.y=0;nub.style.left="34px";nub.style.top="34px"};
stick.addEventListener("pointerup",joyEnd);stick.addEventListener("pointercancel",joyEnd);
