// 鼠标瞄准挥砍、触屏点地移动，粗指针设备自动切换触控界面。
cv.addEventListener("pointerdown",e=>{const r=cv.getBoundingClientRect();
 const mx=e.clientX-r.left,my=e.clientY-r.top;
 if(e.pointerType==="mouse"){S.p.face=Math.atan2(my-VH/2,mx-VW/2);attack()}
 else clickTarget={x:S.p.x+mx-VW/2,y:S.p.y+my-VH/2}});
if(matchMedia("(pointer:coarse)").matches)document.body.classList.add("touch");
