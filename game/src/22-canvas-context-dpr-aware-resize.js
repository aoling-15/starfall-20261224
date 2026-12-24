// 画布与高清屏适配：DPR 封顶 2 倍，窗口尺寸变化实时跟随。
"use strict";
const cv=document.getElementById("cv"),ctx=cv.getContext("2d");
let VW=0,VH=0,DPR=1;
function resize(){DPR=Math.min(devicePixelRatio||1,2);VW=cv.clientWidth;VH=cv.clientHeight;
 cv.width=VW*DPR;cv.height=VH*DPR}addEventListener("resize",resize);
