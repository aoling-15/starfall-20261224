// 世界更新总调度：玩家、刷怪、咆哮、怪物、巨兽、预警、藤墙、地标、任务链、引导依次推进。
function update(dt){S.t+=dt;
 if(S.slowT>0)S.slowT-=dt;
 updatePlayer(dt);
 updateSpawning(dt);
 const target=updateRoar(dt);
 updateMobs(dt);
 updateBeasts(dt);
 updateHazards(dt);
 updateVineWalls(dt);
 updateHurtRipples();
 updateLandmarksAndWaves();
 checkQuestChain();
 updateGuide();
 updateParticlesAndNotes(dt);
 updateHUD(target);
}
