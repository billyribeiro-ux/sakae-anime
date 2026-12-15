<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 const stops=["Spa", "Dunes", "Gate", "Loop", "Sun", "Mist", "Sound"],points=[[162, 57], [162, 273], [282, 393], [282, 507], [415, 374], [415, 177], [308, 70]];
 let at=$state(5);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 23　 /　City transit</small><h1>Solace</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Solace line">
 <g><rect x="50" y="10" width="512" height="574" rx="253" fill="#aec3ac"/><circle cx="313" cy="220" r="166" fill="#fff1c2"/><path d="M51 343Q277 234 560 351V417Q380 700 68 452Z" fill="#ee9c65"/><path d="M45 369Q297 306 551 443Q358 686 76 516Z" fill="#a46043"/><path d="M131 505Q359 378 492 493Q334 609 131 505Z" fill="#713d31"/></g>
 <path d="M45 507H553" stroke="#6a8e46" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M162 57L162 273L282 393L282 507L415 374L415 177L308 70" fill="none" stroke-width="23" stroke="#78453a" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M162 57L162 273L282 393L282 507L415 374L415 177L308 70" fill="none" stroke="#dcdbbb" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#342f23':'#dcdbbb'} r={i===at?29:18} stroke="#342f23" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#dcdbbb':'#342f23'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#342f23" stroke-width="3"/>
 </svg>
 </figure>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #dcdbbb l c h);color:#342f23;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,16.5vw,13rem)/1 'Rethink Sans Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#342f23;color:#dcdbbb}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.36s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:8.5vw}header,aside{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:60dvh}}
</style>
