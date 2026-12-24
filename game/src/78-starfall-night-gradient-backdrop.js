// 星骸猎场夜幕底色：深紫渐变铺满全屏
// 所有地貌与猎物都画在这层之上
function drawBackdrop(){
 const bg=ctx.createLinearGradient(0,0,VW,VH);
 bg.addColorStop(0,"#2a1450");bg.addColorStop(.55,"#1d0b3d");bg.addColorStop(1,"#120826");
 ctx.fillStyle=bg;ctx.fillRect(0,0,VW,VH);
}
