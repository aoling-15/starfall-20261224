// 每帧绘制总调度 v2：地形、边界缝、预警、藤墙、涟漪、实体、引导依次叠。
function draw(){ctx.setTransform(DPR,0,0,DPR,0,0);const p=S.p;
 const shx=(Math.random()-.5)*S.shake,shy=(Math.random()-.5)*S.shake;
 const camX=p.x-VW/2+shx,camY=p.y-VH/2+shy;
 drawBackdrop();
 drawRegions(camX,camY);
 drawBoundarySeams(camX,camY);
 drawCrater(camX,camY);
 drawCamp(camX,camY);
 drawRoute(camX,camY);
 drawLandmarks(p,camX,camY);
 drawVineWalls(camX,camY);
 drawHazards(camX,camY);
 drawRipples(camX,camY);
 const target=activeBeast();
 drawMobs(camX,camY);
 drawBeasts(camX,camY);
 drawPlayer(p,shx,shy);
 drawTargetArrowV2(p,target);
 drawInteractPrompt(camX,camY);
 drawUltBar(p);
 drawQuestCard(target);
 drawGuide();
 drawParticles(camX,camY);
 drawFloats(camX,camY);
}
