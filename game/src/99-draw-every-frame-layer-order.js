// 每帧绘制总调度：震屏相机加各层原顺序调用
// 层序与试玩单文件 draw 完全一致
function draw(){ctx.setTransform(DPR,0,0,DPR,0,0);const p=S.p;
 const shx=(Math.random()-.5)*S.shake,shy=(Math.random()-.5)*S.shake;
 const camX=p.x-VW/2+shx,camY=p.y-VH/2+shy;
 drawBackdrop();
 drawRegions(camX,camY);
 drawCrater(camX,camY);
 drawCamp(camX,camY);
 drawRoute(camX,camY);
 drawLandmarks(p,camX,camY);
 drawRipples(camX,camY);
 const target=activeBeast();
 drawTargetArrow(p,target);
 drawMobs(camX,camY);
 drawBeasts(camX,camY);
 drawPlayer(p,shx,shy);
 drawUltBar(p);
 drawQuestCard(target);
 drawParticles(camX,camY);
 drawFloats(camX,camY);
}
