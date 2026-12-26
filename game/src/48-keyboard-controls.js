// 键盘输入：J 攻击、K/空格翻滚、Q 大招、M 地图、C 图鉴、N 静音。
/* ============ 输入 ============ */
const keys={},joy={x:0,y:0,on:false};let clickTarget=null;
addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true;
 if(e.key===" "){e.preventDefault();roll()}
 if(e.key.toLowerCase()==="j")attack();
 if(e.key.toLowerCase()==="k")roll();
 if(e.key.toLowerCase()==="q")ult();
 if(e.key.toLowerCase()==="e")interactLandmark();
 if(e.key.toLowerCase()==="n"){S.muted=!S.muted;toast(S.muted?"🔇 已静音":"🔊 声音开")}
 if(e.key.toLowerCase()==="m")toggleMap();
 if(e.key.toLowerCase()==="c")toggleCodex();
 if(e.key==="Escape"){hidePanels();if(S.mode==="panel")S.mode="play"}});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
