// 截图摆拍导演：?shot=1..4 直达最热闹局面，两区已净化、战绩拉满。
// 巨兽压在净化金与污染紫交界，涟漪、粒子、大招全开，一帧卖钩子。
const shot=new URLSearchParams(location.search).get("shot");
if(shot){ /* 截图摆拍：最热闹局面 */
 S.mode="play";hidePanels();
 regions[0].purified=true;regions[1].purified=true;S.purified=2;S.cores=268;S.kills=87;
 S.beastsDown=[0,1];spawnBeasts();
 const b=S.beasts.find(x=>x.id===2);
 /* 摆在已净化霜语苔原与污染紫雾沼泽交界：金紫同框 */
 const _dx=regions[2].x-regions[1].x,_dy=regions[2].y-regions[1].y,_dl=Math.hypot(_dx,_dy);
 b.x=regions[1].x+_dx/_dl*760;b.y=regions[1].y+_dy/_dl*760;
 S.beasts.forEach(x=>{if(x!==b){x.x+=2400;x.y+=2400}});
 S.p.x=b.x-270;S.p.y=b.y+100;S.p.face=Math.atan2(b.y-S.p.y,b.x-S.p.x);
 b.state="fight";b.hp=b.maxhp*.58;
 for(let i=0;i<9;i++)spawnMob(true);
 S.route=[{x:regions[0].x,y:regions[0].y},{x:regions[1].x,y:regions[1].y},{x:S.p.x,y:S.p.y}];
 for(let i=0;i<4;i++)S.ripples.push({x:b.x,y:b.y,r:120+i*170,max:1100,gold:false,life:1});
 burst(b.x,b.y,"#ffd977",40,420);S.p.ult=100;
 if(shot==="2"){S.mode="panel";drawMap();showPanel("pMap")}
 if(shot==="3"){S.mode="panel";drawCodex();showPanel("pCodex")}
 if(shot==="4"){offerUpgrades(b)}
 updateHUD()}
