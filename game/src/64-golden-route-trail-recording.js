// 路线记录：每走出一段距离落一个点，地图上连成你的金线足迹。
function recordRoute(p){
 if(S.route.length===0||Math.hypot(p.x-S.route[S.route.length-1].x,p.y-S.route[S.route.length-1].y)>220)
  S.route.push({x:p.x,y:p.y});
}
