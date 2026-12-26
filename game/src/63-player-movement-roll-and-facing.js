// 玩家移动：键盘、摇杆、点地三路输入合流，翻滚加速，朝向跟移动方向。
function updatePlayer(dt){const p=S.p;
 p.atk=Math.max(0,p.atk-dt);p.rollCd=Math.max(0,p.rollCd-dt);p.iframe=Math.max(0,p.iframe-dt);
 p.comboT=Math.max(0,p.comboT-dt);
 let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
 let my=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;
 if(clickTarget&&!mx&&!my){const dx=clickTarget.x-p.x,dy=clickTarget.y-p.y,d=Math.hypot(dx,dy);
  if(d<24)clickTarget=null;else{mx=dx/d;my=dy/d}}
 const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}
 const spd=300*S.stats.speed*(p.roll>0?2.5:1)*(S.slowT>0&&p.roll<=0?.45:1);
 if(p.roll>0)p.roll-=dt;
 if(ml>.08){p.face=Math.atan2(my,mx);p.x+=mx*spd*dt;p.y+=my*spd*dt;S.distance+=spd*dt}
 p.x=Math.max(40,Math.min(W-40,p.x));p.y=Math.max(40,Math.min(H-40,p.y));
 recordRoute(p);
}
