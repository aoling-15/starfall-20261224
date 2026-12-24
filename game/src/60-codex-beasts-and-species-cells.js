// 图鉴格子：巨兽带机制与弱点，怪物带生命与伤害，讨伐过的打勾。
function codexBeastCells(){
 return BEASTS.map(b=>'<div class="cell'+(S.beastsDown.includes(b.id)?" done":"")+'"><b>'+
  (S.beastsDown.includes(b.id)?"✓ ":"✦ ")+b.name+'</b>'+b.mech+'<br>弱点：'+b.weak+'</div>').join("");
}
function codexSpeciesCells(){
 return SPECIES.map(s=>'<div class="cell"><b>'+BIOMES[s.biome].icon+" "+s.name+'</b>生命 '+s.hp+' · 伤害 '+s.dmg+'</div>').join("");
}
