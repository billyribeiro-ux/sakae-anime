<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 const stops=["Lark", "Cherry", "Creek", "Moor", "Downs", "Amber", "Farm"],points=[[86, 231], [178, 323], [178, 482], [286, 482], [422, 346], [422, 172], [523, 71]];
 let at=$state(1);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 13　 /　City transit</small><h1>Sparrow</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Sparrow line">
 <g><path d="M38 188L300 0L259 180L583 91L426 289L565 324L355 398L236 586L247 427L58 498L172 321Z" fill="#ffe4ab"/><circle cx="293" cy="266" r="87" fill="#f7b945"/><path d="M28 285L128 299L267 226L230 275L408 251L274 322L86 353Z" fill="#792455"/></g>
 <path d="M45 482H553" stroke="#ffe0a8" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M86 231L178 323L178 482L286 482L422 346L422 172L523 71" fill="none" stroke-width="23" stroke="#7e294b" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M86 231L178 323L178 482L286 482L422 346L422 172L523 71" fill="none" stroke="#f58958" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#271d37':'#f58958'} r={i===at?29:18} stroke="#271d37" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#f58958':'#271d37'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#271d37" stroke-width="3"/>
 </svg>
 </article>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #f58958 l c h);color:#271d37;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,14.142857142857142vw,13rem)/1 'Rethink Sans Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:0px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#271d37;color:#f58958}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.18s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:7.285714285714286vw}header,footer{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:60dvh}}
</style>
