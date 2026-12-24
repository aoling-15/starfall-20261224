// 地图金线是你走过的路线，地标方块到访后点亮成金色。
function drawMapRouteAndLandmarks(g,sx,sy){
 g.strokeStyle="#ffd977";g.lineWidth=3;g.beginPath();
 S.route.forEach((pt,i)=>i?g.lineTo(pt.x*sx,pt.y*sy):g.moveTo(pt.x*sx,pt.y*sy));g.stroke();
 LANDMARKS.forEach(l=>{g.fillStyle=l.visited?"#ffe066":"#ffffff88";
  g.fillRect(l.x*sx-2.5,l.y*sy-2.5,5,5)});
}
