// 分步引导：移动 → 翻滚躲红圈 → 跟咆哮涟漪走，逐步出现不堆屏。
const GUIDE_STEPS=[
 "① WASD / 摇杆移动，靠近怪物自动亮出星刃",
 "② 空格 / K 翻滚——无敌帧穿过红圈与冰环",
 "③ 跟着咆哮涟漪的亮弧方向走，猎杀第一只巨兽",
];
function updateGuide(){
 if(S.guide===0&&S.distance>220)S.guide=1;
 else if(S.guide===1&&S.rolled)S.guide=2;
 else if(S.guide===2&&S.beasts.some(b=>b.state==="fight"))S.guide=3;
}
function drawGuide(){
 if(S.guide>=3||S.mode!=="play")return;
 const txt=GUIDE_STEPS[S.guide];
 ctx.font="bold 15px sans-serif";
 const w=ctx.measureText(txt).width+36;
 ctx.fillStyle="#120826dd";ctx.strokeStyle="#ffd977";ctx.lineWidth=1.5;
 const x=VW/2-w/2,y=VH-92;
 ctx.beginPath();ctx.roundRect(x,y,w,34,17);ctx.fill();ctx.stroke();
 ctx.fillStyle="#ffe9b0";ctx.textAlign="center";
 ctx.fillText(txt,VW/2,y+22);
}
