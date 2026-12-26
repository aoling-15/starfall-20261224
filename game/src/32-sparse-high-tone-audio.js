// 音频：稀疏高音，无持续低频——星尘般的正弦短音与五声音阶。
/* 音频：稀疏高音，无持续低频 */
let AC=null,noteT=0;
function tone(f,dur=.35,vol=.05){if(S.muted)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
 const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=Math.max(440,f);
 g.gain.setValueAtTime(vol,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+dur);
 o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+dur)}catch(e){}}
const SCALE=[880,1046.5,1318.5,1568,2093];
