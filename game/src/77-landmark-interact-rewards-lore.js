// 地标互动：靠近出 E/点按提示，互动给星核/回血/大招充能并读一段 lore。
const LANDMARK_LORE={
 "星陨坑":"坑底还烫着，星核碎片在土里发光。",
 "猎人驿站":"前代猎人留下的补给与路线图。",
 "断剑碑":"碑下埋着第一把星刃的碎片。",
 "观星台":"从这里能看清五区污染的边界。",
 "净化泉":"泉水洗掉污染，也洗掉伤口。",
 "古战场":"紫黑与金色在这里拉锯过很多年。",
 "星核矿脉":"矿脉深处传来巨兽的咆哮回声。",
 "风蚀拱门":"风穿过拱门，像有人在吹哨指路。",
 "沉星祭坛":"祭坛上的星图指向中央陨星坑。",
 "瞭望塔":"塔顶能望见环形大陆的全貌。",
 "陨铁熔炉":"熔炉余温未散，可淬炼星刃。",
 "归航灯塔":"灯塔的光只照向已净化的土地。",
};
function interactLandmark(){
 const l=S.nearLandmark;
 if(!l||S.mode!=="play")return;
 if(l.done){toast("◆ 「"+l.name+"」已探索——"+(LANDMARK_LORE[l.kind]||""));return}
 l.done=true;l.visited=true;
 const reward=l.seed%3;
 if(reward===0){S.cores+=14;S.coresEarned+=14;float(l.x,l.y-50,"✦+14")}
 else if(reward===1){S.p.hp=Math.min(S.p.maxhp,S.p.hp+30);float(l.x,l.y-50,"❤+30","#7ac74f")}
 else{S.p.ult=Math.min(100,S.p.ult+35);float(l.x,l.y-50,"🌠+35%","#ffe066")}
 burst(l.x,l.y,"#ffd977",30,320);tone(1318.5,.5,.05);
 toast("◆ 「"+l.name+"」"+(LANDMARK_LORE[l.kind]||""));
 checkQuestChain();save();updateHUD();
}
function drawInteractPrompt(camX,camY){
 const l=S.nearLandmark;
 if(!l||S.mode!=="play")return;
 const x=l.x-camX,y=l.y-camY-58;
 ctx.font="bold 14px sans-serif";ctx.textAlign="center";
 const txt=(l.done?"◆ ":"✦ 按 E 互动 · ")+l.name;
 const w=ctx.measureText(txt).width+28;
 ctx.fillStyle="#120826dd";ctx.strokeStyle="#ffd977";ctx.lineWidth=1.5;
 ctx.beginPath();ctx.roundRect(x-w/2,y-16,w,30,15);ctx.fill();ctx.stroke();
 ctx.fillStyle="#ffe9b0";ctx.fillText(txt,x,y+5);
}
