// 截图摆拍导演 v2：?shot=1..4 最热闹局面，金紫斜切、主角光弧、巨兽剪影同框。
// 主图：玩家站金色净化侧西南挥刃，霜语母后在污染侧东北，边界缝斜切画面。
const shot=new URLSearchParams(location.search).get("shot");
if(shot){
 S.mode="play";hidePanels();S.guide=3;S.rolled=true;
 if(shot==="1")S.frozen=true; // 主图定格：斩击弧与红圈不衰减
 regions[0].purified=true;regions[4].purified=true;S.purified=2;
 S.cores=268;S.kills=87;S.questIdx=1;S.questBase=84;
 S.beastsDown=[0];spawnBeasts();
 const b=S.beasts.find(x=>x.id===1);
 const _dx=regions[1].x-regions[0].x,_dy=regions[1].y-regions[0].y,_dl=Math.hypot(_dx,_dy);
 const _ux=_dx/_dl,_uy=_dy/_dl;
 // 巨兽压在边界缝污染侧，玩家在净化侧西南——斜切构图
 b.x=regions[0].x+_ux*900;b.y=regions[0].y+_uy*900;
 S.beasts.forEach(x=>{if(x!==b){x.x+=2600;x.y+=2600}});
 S.p.x=b.x-262;S.p.y=b.y+34;
 S.p.face=Math.atan2(b.y-S.p.y,b.x-S.p.x);
 S.p.atk=.16;S.p.combo=2;S.p.hp=86;S.p.ult=100;
 b.state="fight";b.hp=b.maxhp*.58;b.phase=2;
 b.face=Math.atan2(S.p.y-b.y,S.p.x-b.x);
 // 地标摆进画面（摆拍专用落点）
 const lm=LANDMARKS[2];lm.x=S.p.x-330;lm.y=S.p.y+96;lm.done=true;lm.visited=true;
 const lm2=LANDMARKS[14];lm2.x=b.x+300;lm2.y=b.y+168;lm2.done=false;
 S.nearLandmark=null;
 S.mobs=[];
 [[-190,-150,1],[-430,-60,0],[120,190,2],[430,60,3],[-120,210,1],[520,-190,2]]
  .forEach(o=>spawnMobAt(S.p.x+o[0],S.p.y+o[1],o[2]));
 S.route=[{x:regions[4].x,y:regions[4].y},{x:regions[0].x,y:regions[0].y},{x:S.p.x,y:S.p.y}];
 for(let i=0;i<4;i++)S.ripples.push({x:b.x,y:b.y,r:130+i*175,max:1150,gold:false,life:1});
 S.ripples.push({x:regions[0].x,y:regions[0].y,r:520,max:1180,gold:true,life:1});
 spawnHazard(S.p.x+150,S.p.y-185,95,2.6,b.dmg);
 burst(b.x-70,b.y+36,"#ffd977",42,430);
 burst(S.p.x+80,S.p.y-46,"#ffe066",24,320);
 if(shot==="2"){S.mode="panel";drawMap();showPanel("pMap")}
 if(shot==="3"){S.mode="panel";drawCodex();showPanel("pCodex")}
 if(shot==="4"){offerUpgrades(b)}
 updateHUD();
}
