// 提示条：净化、解锁与系统消息统一弹出，3.4 秒自动收起。
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("on");
 clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),3400)}
