// 环形大陆地图：已净化区域染金、未净化区域泛紫，一眼看清进度。
function drawMapRegions(g,sx,sy){
 regions.forEach(r=>{const b=BIOMES[r.biome];
  g.beginPath();g.arc(r.x*sx,r.y*sy,r.r*sx,0,6.29);
  g.fillStyle=r.purified?"#d9a44155":"#5a2a8a66";g.fill();
  g.strokeStyle=r.purified?"#ffd977":"#b26bff";g.lineWidth=2;g.stroke();
  g.fillStyle=r.purified?"#ffd977":"#c9a6ff";g.font="bold 15px sans-serif";g.textAlign="center";
  g.fillText(b.icon+" "+b.name+(r.purified?" ✓净化":""),r.x*sx,Math.max(22,r.y*sy-r.r*sy+22))});
}
