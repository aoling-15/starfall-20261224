// 巨兽机制分发：扩环、召唤护体幼体、冲锋扑击、拖拽减速各走一路。
function beastMechanism(b,dx,dy,d,p){
   if(b.kind==="ring"||b.kind==="slam"||b.kind==="final")
    S.ripples.push({x:b.x,y:b.y,r:60,max:560,gold:false,life:1,hurt:true,dmg:b.dmg});
   else if(b.kind==="summon"){for(let i=0;i<3;i++)spawnMob(false);toast("🫧 "+b.name+" 召唤了护体幼体")}
   else if(b.kind==="charge"||b.kind==="dive"||b.kind==="burrow"){b.x+=dx/d*330;b.y+=dy/d*330;S.shake=7}
   else if(b.kind==="slow"){p.x-=dx/d*40;p.y-=dy/d*40}
}
