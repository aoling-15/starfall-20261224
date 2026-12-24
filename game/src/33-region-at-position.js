// 区域判定：按最近区域中心定位生态，决定刷怪与净化归属。
/* ============ 实体 ============ */
function regionAt(x,y){let best=null,bd=1e18;regions.forEach(r=>{const d=(x-r.x)**2+(y-r.y)**2;if(d<bd){bd=d;best=r}});
 return Math.sqrt(bd)<best.r+500?best:null}
