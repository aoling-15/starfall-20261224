// 粒子、飘字与稀疏环境音符的衰减，屏幕震动也在此收尾。
function updateParticlesAndNotes(dt){
 S.parts=S.parts.filter(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.92;q.vy*=.92;q.life-=dt;return q.life>0});
 S.floats=S.floats.filter(f=>{f.y-=44*dt;f.life-=dt;return f.life>0});
 noteT-=dt;if(noteT<=0){noteT=2.6+Math.random()*2.4;tone(SCALE[Math.floor(Math.random()*SCALE.length)],.8,.016)}
 S.shake=Math.max(0,S.shake-40*dt);
}
