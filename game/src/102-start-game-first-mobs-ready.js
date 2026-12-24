// 开局即入猎场：巨兽刷新、五只小怪出生可砍，路线从脚下开始记。
// 普通模式与无尽模式共用同一入口，只差一句开场提示。
function startGame(endless){hidePanels();S.mode="play";S.endless=!!endless;S.t=0;
 spawnBeasts();S.mobs=[];for(let i=0;i<5;i++)spawnMob(true); /* 出生即有怪可砍 */
 S.route=[{x:S.p.x,y:S.p.y}];updateHUD();
 toast(endless?"♾ 无尽模式——活下去":"👂 顺着咆哮涟漪走，第一只巨兽在等你");
 tone(1318.5,.5,.05)}
