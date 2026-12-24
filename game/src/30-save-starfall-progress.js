// 存档：星核、净化、强化与区域状态一并落盘，关掉页面进度不丢。
function save(){try{localStorage.setItem("starfall-save",JSON.stringify({
 cores:S.cores,purified:S.purified,beastsDown:S.beastsDown,ups:S.ups,kills:S.kills,
 coresEarned:S.coresEarned,distance:Math.floor(S.distance),maxhp:S.p.maxhp,stats:S.stats,
 regions:regions.map(r=>r.purified)}))}catch(e){}}
