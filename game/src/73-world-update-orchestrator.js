// 世界更新总调度：玩家、刷怪、咆哮、怪物、巨兽、地标、粒子依次推进。
function update(dt){S.t+=dt;
 updatePlayer(dt);
 updateSpawning(dt);
 const target=updateRoar(dt);
 updateMobs(dt);
 updateBeasts(dt);
 updateHurtRipples();
 updateLandmarksAndWaves();
 updateParticlesAndNotes(dt);
 updateHUD(target);
}
