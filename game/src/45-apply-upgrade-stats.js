// 强化生效：生命、护甲、翻滚冷却各有上限，其余属性直接叠加。
function applyUpgrade(u){S.ups.push(u.name);S.upgradesTaken=S.ups.length;
 if(u.stat==="maxhp"){S.p.maxhp+=u.val;S.p.hp=S.p.maxhp}
 else if(u.stat==="armor")S.stats.armor=Math.min(.6,S.stats.armor+u.val);
 else if(u.stat==="rollcd")S.stats.rollcd=Math.max(.35,S.stats.rollcd+u.val);
 else S.stats[u.stat]+=u.val}
