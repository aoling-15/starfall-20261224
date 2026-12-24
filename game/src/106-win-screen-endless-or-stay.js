// 胜利之后二选一：转入无尽模式继续猎，或留在已净化的世界漫游。
document.getElementById("bWinEndless").onclick=()=>startGame(true);
document.getElementById("bWinStay").onclick=()=>{hidePanels();S.mode="play"};
