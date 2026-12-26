// 巨兽机制组三：双生夹击、三连砸地、减速领域、藤墙封路、终焉五招轮换。
function mechTwin(b,dx,dy,d,p){
 spawnMobAt(b.x-dx/d*260,b.y-dy/d*260,3);
 spawnHazard(p.x,p.y,115,.7,b.dmg+6);
 toast("🐺 双生夹击——佯攻在前，绕后的是影狼！");
 setTimeout(()=>{if(S.beasts.includes(b)){b.x=p.x-dx/d*170;b.y=p.y-dy/d*170;S.shake=8}},680);
}
function mechSlam(b,p){
 for(let i=0;i<3;i++){
  const a=Math.random()*6.28,off=i===0?0:150;
  spawnHazard(p.x+Math.cos(a)*off,p.y+Math.sin(a)*off,135,.65+i*.45,b.dmg+8);
 }
 toast("🔨 锻打三连震——红圈依次落下，别站桩！");
}
function mechSlow(b,p){
 S.slowT=2.6;
 spawnHazard(p.x,p.y,170,1.0,b.dmg);
 toast("🪼 梦境迟滞领域——移速大减，翻滚脱离！");
}
function mechVine(b,dx,dy,d){
 const mx=b.x+dx*.45,my=b.y+dy*.45,px=-dy/d,py=dx/d;
 [-150,0,150].forEach(off=>spawnVineWall(mx+px*off,my+py*off));
 toast("🦌 棘藤封路——藤墙切分战场，绕墙打棘冠之间！");
}
const FINAL_CYCLE=["charge","ring","breath","summon","slam"];
function mechFinal(b,dx,dy,d,p){
 const kind=FINAL_CYCLE[S.castCycle%FINAL_CYCLE.length];S.castCycle++;
 toast("🌠 陨星之心轮换招式："+kind);
 beastMechanismKind(kind,b,dx,dy,d,p);
}
