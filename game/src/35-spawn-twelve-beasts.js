// 巨兽布点：区域守护、游荡巨兽与中央最终巨兽各就其位沉睡。
function spawnBeasts(){S.beasts=BEASTS.filter(b=>!S.beastsDown.includes(b.id)).map(b=>{
 let x,y;if(b.region>=0){x=regions[b.region].x;y=regions[b.region].y}
 else if(b.final){x=CX;y=CY}else{const a=b.id/6*6.28;x=CX+Math.cos(a)*950;y=CY+Math.sin(a)*950}
 return{...b,x,y,maxhp:b.hp,vx:0,vy:0,hit:0,atkCd:2,phase:1,state:"sleep",stateT:0,roar:0}})}
