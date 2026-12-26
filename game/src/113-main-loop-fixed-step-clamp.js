// 主循环：帧间隔钳在 0.05 秒内防跳帧，游玩时更新、任何状态都绘制。
let last=performance.now();
function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 if(S.mode==="play"&&!S.frozen)update(dt);
 draw();requestAnimationFrame(loop)}
