<script lang="ts">
  import '@fontsource-variable/unbounded';
 const stops=["Central", "Tower", "Dome", "East", "Junction", "Hilltop", "Span"],points=[[102, 436], [102, 294], [232, 164], [369, 164], [508, 303], [508, 441], [287, 441]];
 let at=$state(4);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 10　 /　City transit</small><h1>Union</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Union line">
 <g><path d="M50 501V231H127V78H183V328H228V167L274 143L300 156V279H341V315H392V113H418L440 12L469 113H495V334H545V501Z" fill="#564a7b"/>{#each Array(8) as _, i (i)}<path d={"M146 "+(112+i*22)+"h19M414 "+(139+i*24)+"h54M246 "+(188+i*26)+"h36"} stroke="#e6c894" stroke-width="10"/>{/each}{#each Array(3) as _, i (i)}<path d={"M77 "+(522+i*19)+"h460"} stroke="#534875" stroke-width="4"/>{/each}</g>
 <path d="M31 286L369 164H553" stroke="#7fcaaa" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M102 436L102 294L232 164L369 164L508 303L508 441L287 441" fill="none" stroke-width="23" stroke="#fd5651" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M102 436L102 294L232 164L369 164L508 303L508 441L287 441" fill="none" stroke="#1a1b1c" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#edecdd':'#1a1b1c'} r={i===at?29:18} stroke="#edecdd" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#1a1b1c':'#edecdd'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#edecdd" stroke-width="3"/>
 </svg>
 </article>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #1a1b1c l c h);color:#edecdd;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Unbounded Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:0px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#edecdd;color:#1a1b1c}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 0.91s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}main{justify-items:end;text-align:right}article{position:absolute;left:2vw;bottom:8dvh}svg{width:min(84dvh,53vw)}aside{width:37vw}}
</style>
