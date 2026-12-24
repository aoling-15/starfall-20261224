// 粒子爆发：命中、击杀与大招的星屑飞溅，颜色随事件变化。
function burst(x,y,color,n,spd){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*(spd||260);
 S.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.6+Math.random()*.8,color,r:2+Math.random()*4})}}
