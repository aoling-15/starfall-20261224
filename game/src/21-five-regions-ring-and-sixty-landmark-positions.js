// 五区绕世界中心成环排布，60 处地标按种子散进各自区域。
"use strict";
const regions=BIOMES.map((b,i)=>{const a=i/5*Math.PI*2-Math.PI/2;
 return{biome:i,x:CX+Math.cos(a)*1650,y:CY+Math.sin(a)*1650,r:1180,purified:false,beastId:i}});
LANDMARKS.forEach(l=>{const r=regions[l.biome],q=rng(l.seed+7),a=q()*6.28,d=200+q()*820;
 l.x=r.x+Math.cos(a)*d;l.y=r.y+Math.sin(a)*d;l.visited=false});
