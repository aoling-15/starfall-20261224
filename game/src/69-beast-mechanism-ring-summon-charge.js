// 巨兽机制分发：12 只巨兽 12 种机制各走一路，终焉轮换五招。
const MECH_DISPATCH={
 charge:mechCharge,ring:mechRing,summon:mechSummon,
 burrow:mechBurrow,breath:mechBreath,dive:mechDive,armor:mechArmor,
 twin:mechTwin,slam:mechSlam,slow:mechSlow,vine:mechVine,final:mechFinal,
};
function beastMechanismKind(kind,b,dx,dy,d,p){
 const fn=MECH_DISPATCH[kind];
 if(fn)fn(b,dx,dy,d,p);
}
function beastMechanism(b,dx,dy,d,p){
 beastMechanismKind(b.kind,b,dx,dy,d,p);
}
