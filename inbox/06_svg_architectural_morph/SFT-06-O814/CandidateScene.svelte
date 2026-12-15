<script lang="ts">
  import '@fontsource-variable/fraunces';
 const stops=["Civic", "Moss", "Chapel", "Port", "Engine", "Vale", "Road"],points=[[103, 508], [103, 85], [240, 85], [240, 458], [371, 458], [371, 186], [506, 186]];
 let at=$state(2);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 14　 /　City transit</small><h1>Leaf</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Leaf line">
 <g><path d="M52 562Q-90 125 547 32Q705 543 52 562Z" fill="#4c8866"/><path d="M29 577L503 82M89 524L95 255M98 491L349 480M227 352L214 111M227 352L533 320M345 219L343 89M345 219L509 212" fill="none" stroke="#b7d779" stroke-width="14"/></g>
 <path d="M240 45V561" stroke="#368172" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M103 508L103 85L240 85L240 458L371 458L371 186L506 186" fill="none" stroke-width="23" stroke="#88a7ff" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M103 508L103 85L240 85L240 458L371 458L371 186L506 186" fill="none" stroke="#13352b" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#80face':'#13352b'} r={i===at?29:18} stroke="#80face" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#13352b':'#80face'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#80face" stroke-width="3"/>
 </svg>
 </article>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #13352b l c h);color:#80face;font:560 15px system-ui;overflow:clip}
 h1{font:570 clamp(3rem,20vw,13rem)/1 'Fraunces Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#80face;color:#13352b}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.27s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:11vw}main{align-content:center;gap:3em}article{position:absolute;right:4vw;top:8dvh}svg{width:min(84dvh,50vw)}footer{width:31vw;flex-direction:column;align-items:start}}
</style>
