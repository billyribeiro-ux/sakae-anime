<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 const stops=["Launch", "Signal", "Cloud", "Relay", "Spin", "Sky", "Sunset"],points=[[55, 477], [235, 477], [447, 265], [448, 88], [193, 88], [193, 257], [313, 257]];
 let at=$state(5);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 11　 /　City transit</small><h1>Aerial</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Aerial line">
 <g><path d="M7 44H575V538H7Z" fill="#8f627c"/>{#each Array(6) as _, i (i)}<path d={"M"+(i*95+18)+" 55v468"} stroke="#bb899a" stroke-width="10"/>{/each}<path d="M-7 239Q21 120 142 184Q189 89 275 137Q318 163 318 216Q381 192 419 259H-7Z M145 492Q174 408 289 427C298 314 465 312 503 416Q582 402 599 489Z" fill="#ffecca"/></g>
 <path d="M22 88H448L571 -35H590" stroke="#a5d9f0" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M55 477L235 477L447 265L448 88L193 88L193 257L313 257" fill="none" stroke-width="23" stroke="#f48462" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M55 477L235 477L447 265L448 88L193 88L193 257L313 257" fill="none" stroke="#453854" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#f2c2c1':'#453854'} r={i===at?29:18} stroke="#f2c2c1" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#453854':'#f2c2c1'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#f2c2c1" stroke-width="3"/>
 </svg>
 </figure>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #453854 l c h);color:#f2c2c1;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,16.5vw,13rem)/1 'Bricolage Grotesque Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#f2c2c1;color:#453854}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.0s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:8.5vw}figure{position:absolute;right:0;top:5dvh}svg{width:min(90dvh,56vw)}aside{width:36vw}}
</style>
