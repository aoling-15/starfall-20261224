// 地图上的星标是巨兽（终局兽为粉红），白点金圈是你自己。
function drawMapBeastsAndPlayer(g,sx,sy){
 S.beasts.forEach(b=>{g.fillStyle=b.final?"#ff2e88":"#ffb3ff";g.font="17px sans-serif";g.textAlign="center";
  g.fillText("✦",b.x*sx,b.y*sy+6)});
 g.fillStyle="#fff";g.beginPath();g.arc(S.p.x*sx,S.p.y*sy,6,0,6.29);g.fill();
 g.strokeStyle="#ffd977";g.lineWidth=2.5;g.stroke();
 g.fillStyle="#ffd977";g.font="bold 13px sans-serif";g.fillText("你",S.p.x*sx,S.p.y*sy-12);
}
