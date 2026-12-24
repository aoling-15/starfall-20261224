// 面板切换：只显示目标面板，内容回顶并自动聚焦首个按钮。
/* ============ 面板 ============ */
function showPanel(id){document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("on",p.id===id));
 const card=document.querySelector("#"+id+" .card");if(card)card.scrollTop=0;
 const b=document.querySelector("#"+id+" button");if(b)setTimeout(()=>b.focus({preventScroll:true}),60)}
