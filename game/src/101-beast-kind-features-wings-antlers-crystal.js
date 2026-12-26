// 十二巨兽种类特征：翅膀/触手/鹿角/晶甲/蝎尾/鱼鳍/狼耳/炉门/冰冠/熔裂/孢子。
function drawBeastKindFeature(b,x,y,s,locked){
 if(b.buried>0)return;
 ctx.save();ctx.translate(x,y);
 ctx.scale(Math.cos(b.face||0)<0?-1:1,1);
 const flap=Math.sin(S.t*4+b.id)*8*s;
 if(b.kind==="dive"||b.kind==="final"){
  ctx.fillStyle=locked?"#3d2a6b":"#6b2a9a";ctx.strokeStyle="#ffb3ff";ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(-6*s,-30*s);
  ctx.quadraticCurveTo(-58*s,-86*s-flap,-104*s,-64*s-flap);
  ctx.quadraticCurveTo(-62*s,-38*s,-44*s,-14*s);
  ctx.quadraticCurveTo(-24*s,-26*s,-6*s,-30*s);ctx.fill();ctx.stroke();
 }
 if(b.kind==="slow"){
  ctx.strokeStyle="rgba(178,107,255,.85)";ctx.lineWidth=6*s;ctx.lineCap="round";
  for(let i=0;i<5;i++){
   const tx=(-36+i*18)*s;
   ctx.beginPath();ctx.moveTo(tx,34*s);
   ctx.quadraticCurveTo(tx+Math.sin(S.t*3+i)*12*s,58*s,tx+Math.cos(S.t*2+i)*10*s,78*s);
   ctx.stroke();
  }
 }
 if(b.kind==="vine"){
  ctx.strokeStyle="#7ac74f";ctx.lineWidth=5*s;ctx.lineCap="round";
  [0,1].forEach(k=>{
   const bx=(44+k*14)*s;
   ctx.beginPath();ctx.moveTo(bx,-38*s);
   ctx.quadraticCurveTo(bx-6*s,-72*s,bx-20*s,-88*s);ctx.stroke();
   ctx.beginPath();ctx.moveTo(bx-8*s,-62*s);ctx.lineTo(bx+8*s,-80*s);ctx.stroke();
   ctx.beginPath();ctx.moveTo(bx-14*s,-76*s);ctx.lineTo(bx-30*s,-88*s);ctx.stroke();
  });
 }
 if(b.kind==="armor"){
  ctx.fillStyle="rgba(159,232,255,.8)";ctx.strokeStyle="#fff";ctx.lineWidth=1.6;
  [[-30,-34,20],[-2,-44,26],[28,-36,18],[8,-24,15]].forEach(C=>{
   ctx.beginPath();ctx.moveTo((C[0]-11)*s,(C[1]+12)*s);
   ctx.lineTo(C[0]*s,(C[1]-C[2])*s);ctx.lineTo((C[0]+11)*s,(C[1]+12)*s);
   ctx.closePath();ctx.fill();ctx.stroke();
  });
 }
 if(b.kind==="burrow"){
  ctx.strokeStyle="#8a5a2a";ctx.lineWidth=8*s;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(-52*s,-8*s);
  ctx.quadraticCurveTo(-92*s,-52*s,-58*s,-84*s);ctx.stroke();
  ctx.fillStyle="#ffd977";ctx.beginPath();
  ctx.moveTo(-58*s,-98*s);ctx.lineTo(-46*s,-76*s);ctx.lineTo(-70*s,-74*s);
  ctx.closePath();ctx.fill();
 }
 if(b.kind==="breath"){
  ctx.fillStyle="rgba(74,217,201,.75)";
  ctx.beginPath();ctx.moveTo(-16*s,-36*s);
  ctx.quadraticCurveTo(4*s,-76*s,26*s,-38*s);
  ctx.quadraticCurveTo(4*s,-48*s,-16*s,-36*s);ctx.fill();
 }
 if(b.kind==="twin"){
  ctx.fillStyle=locked?"#3d2a6b":"#5a2a8a";
  [[40,-44],[58,-46]].forEach(E=>{
   ctx.beginPath();ctx.moveTo((E[0]-7)*s,E[1]*s);
   ctx.lineTo(E[0]*s,(E[1]-20)*s);ctx.lineTo((E[0]+8)*s,E[1]*s);
   ctx.closePath();ctx.fill();
  });
  ctx.fillStyle="#ffe066";ctx.font="bold "+Math.round(15*s)+"px sans-serif";
  ctx.textAlign="center";ctx.fillText("☾",50*s,-52*s);
 }
 if(b.kind==="slam"){
  ctx.fillStyle="#2a1450";ctx.strokeStyle="#ff7a45";ctx.lineWidth=3;
  ctx.beginPath();ctx.roundRect(-16*s,-16*s,34*s,34*s,6*s);ctx.fill();ctx.stroke();
  ctx.fillStyle="#ff7a45";ctx.beginPath();ctx.arc(1*s,1*s,8*s,0,6.29);ctx.fill();
 }
 if(b.kind==="ring"){
  ctx.fillStyle="#9fe8ff";
  for(let i=0;i<5;i++){
   const cx=(34+i*10)*s;
   ctx.beginPath();ctx.moveTo(cx-5*s,-42*s);ctx.lineTo(cx,-62*s-(i%2)*10*s);
   ctx.lineTo(cx+5*s,-42*s);ctx.closePath();ctx.fill();
  }
 }
 if(b.kind==="charge"){
  ctx.strokeStyle="#ff7a45";ctx.lineWidth=3.4*s;
  ctx.beginPath();ctx.moveTo(-40*s,-18*s);ctx.lineTo(-14*s,-4*s);ctx.lineTo(-26*s,14*s);ctx.stroke();
  ctx.beginPath();ctx.moveTo(6*s,-26*s);ctx.lineTo(22*s,-8*s);ctx.lineTo(10*s,10*s);ctx.stroke();
 }
 if(b.kind==="summon"){
  for(let i=0;i<6;i++){
   const a=S.t*.9+i/6*6.28;
   ctx.fillStyle="rgba(178,107,255,.85)";
   ctx.beginPath();ctx.arc(Math.cos(a)*66*s,-16*s+Math.sin(a)*30*s,5*s,0,6.29);ctx.fill();
  }
 }
 ctx.restore();
}
