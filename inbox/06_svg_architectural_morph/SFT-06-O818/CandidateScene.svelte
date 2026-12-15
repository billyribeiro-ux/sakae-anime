<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 const stops=["Node", "Club", "Foyer", "West", "Bank", "Echo", "Dock"],points=[[83, 333], [198, 448], [477, 448], [477, 149], [252, 149], [252, 319], [365, 319]];
 let at=$state(6);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 18　 /　City transit</small><h1>Jubilee</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Jubilee line">
 <g>{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><path d="M300 300L263 8H326Z" fill="#fb84b1"/></g>{/each}<circle cx="300" cy="300" r="212" fill="#f8cea7"/>{#each Array(11) as _, i (i)}<g transform={"rotate(" + i * 32.7273 + " 300 300)"}><circle cx="300" cy="118" r="21" fill="#932261"/></g>{/each}<circle cx="300" cy="300" r="135" fill="#f88ea8"/></g>
 <path d="M45 149H553" stroke="#c0455a" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M83 333L198 448L477 448L477 149L252 149L252 319L365 319" fill="none" stroke-width="23" stroke="#1d6b60" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M83 333L198 448L477 448L477 149L252 149L252 319L365 319" fill="none" stroke="#d5adfc" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#281947':'#d5adfc'} r={i===at?29:18} stroke="#281947" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#d5adfc':'#281947'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#281947" stroke-width="3"/>
 </svg>
 </article>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #d5adfc l c h);color:#281947;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,14.142857142857142vw,13rem)/1 'Plus Jakarta Sans Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#281947;color:#d5adfc}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 0.91s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:7.285714285714286vw}section,aside{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:60dvh}}
</style>
