<script lang="ts">
  import '@fontsource-variable/unbounded';
 const stops=["Cloud", "Terminal", "Waterfall", "Bend", "Meadow", "Ravine", "Bay"],points=[[186, 79], [245, 138], [245, 232], [365, 352], [365, 390], [426, 451], [426, 542]];
 let at=$state(2);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 02　 /　City transit</small><h1>Cascade</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Cascade line">
 {#each Array(10) as _, i (i)}<circle cx="300" cy="300" r={i*29} stroke="#191a18" fill="none" opacity=".29"/>{/each}
 <path d="M365 22V352L269 448V588" stroke="#f16442" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M186 79L245 138L245 232L365 352L365 390L426 451L426 542" fill="none" stroke-width="23" stroke="#0c6997" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M186 79L245 138L245 232L365 352L365 390L426 451L426 542" fill="none" stroke="#ece8da" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#191a18':'#ece8da'} r={i===at?29:18} stroke="#191a18" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#ece8da':'#191a18'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#191a18" stroke-width="3"/>
 </svg>
 </article>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #ece8da l c h);color:#191a18;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,14.142857142857142vw,13rem)/1 'Unbounded Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#191a18;color:#ece8da}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 0.91s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:7.285714285714286vw}main{grid-template-columns:55% 45%;align-content:center}article{grid-row:span 2;grid-column:1}section{order:1;align-self:end}svg{width:min(82dvh,47vw)}footer{order:2;align-self:start}}
</style>
