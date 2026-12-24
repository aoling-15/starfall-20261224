// 读档：恢复星核、强化、属性与五区净化状态，满血续猎。
function load(){try{const d=JSON.parse(localStorage.getItem("starfall-save"));if(!d)return false;
 Object.assign(S,{cores:d.cores,purified:d.purified,beastsDown:d.beastsDown,ups:d.ups,kills:d.kills,
 coresEarned:d.coresEarned,distance:d.distance,stats:d.stats});S.p.maxhp=d.maxhp;S.p.hp=d.maxhp;
 d.regions.forEach((v,i)=>regions[i].purified=v);return true}catch(e){return false}}
