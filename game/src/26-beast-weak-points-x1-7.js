// 弱点方位：每只巨兽弱点在不同方位，打中弱点区伤害 ×1.7 并飘字明示。
// 绕后型（冲锋/晶甲/双生）、正面腹部型（召唤/吐息/终焉）、头顶型（冰环/水母/星鹿）。
const WEAK_SIDE={charge:"back",armor:"back",twin:"back",burrow:"side",dive:"side",
 slam:"side",ring:"front",summon:"front",breath:"front",slow:"front",vine:"front",final:"front"};
function beastWeakHit(b){
 const p=S.p;
 const angToPlayer=Math.atan2(p.y-b.y,p.x-b.x);
 let da=angToPlayer-(b.face||0);
 while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;
 const side=WEAK_SIDE[b.kind]||"front";
 if(side==="back")return Math.abs(da)>2.2;
 if(side==="side")return Math.abs(Math.abs(da)-1.57)<.8;
 return Math.abs(da)<1.05;
}
function weakPointPos(b){
 const side=WEAK_SIDE[b.kind]||"front";
 const a=(b.face||0)+(side==="back"?Math.PI:side==="side"?1.57:0);
 const d=side==="front"?34*b.scale:46*b.scale;
 return{x:b.x+Math.cos(a)*d,y:b.y+Math.sin(a)*d+10*b.scale};
}
