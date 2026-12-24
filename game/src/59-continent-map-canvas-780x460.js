// 大陆地图画布：深紫底，按世界尺寸等比缩放后依次叠区域、路线与标记。
function drawMap(){const c=document.getElementById("mapCv"),g=c.getContext("2d");
 g.fillStyle="#160a30";g.fillRect(0,0,780,460);const sx=780/W,sy=460/H;
 drawMapRegions(g,sx,sy);
 drawMapRouteAndLandmarks(g,sx,sy);
 drawMapBeastsAndPlayer(g,sx,sy);
}
