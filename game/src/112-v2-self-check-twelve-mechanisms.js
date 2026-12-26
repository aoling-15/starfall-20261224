// v2 自检：12 只巨兽机制互不重复、弱点方位齐全、任务链引用有效。
(function(){
 const kinds=BEASTS.map(b=>b.kind);
 const v2checks={
  twelveKinds:new Set(kinds).size===12,
  dispatchComplete:kinds.every(k=>typeof MECH_DISPATCH[k]==="function"),
  weakSides:kinds.every(k=>!!WEAK_SIDE[k]),
  questRefs:QUESTS.every(q=>q.ref!=null),
  finalCycle:FINAL_CYCLE.length===5,
 };
 console.assert(Object.values(v2checks).every(Boolean),"STARFALL v2 self-check",v2checks);
 if(window.__starfall)window.__starfall.v2checks=v2checks;
})();
