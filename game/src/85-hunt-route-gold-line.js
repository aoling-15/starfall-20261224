// 猎杀路线金线：走过的路连成一条金线
function drawRoute(camX,camY){
 ctx.strokeStyle="#ffd977aa";ctx.lineWidth=4;ctx.lineJoin="round";ctx.beginPath();
 S.route.forEach((pt,i)=>i?ctx.lineTo(pt.x-camX,pt.y-camY):ctx.moveTo(pt.x-camX,pt.y-camY));ctx.stroke();
}
