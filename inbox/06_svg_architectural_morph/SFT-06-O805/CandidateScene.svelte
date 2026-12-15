<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 const stops=["Sound", "Garnet", "Pool", "Resort", "Row", "Market", "Haven"],points=[[117, 513], [117, 336], [278, 175], [278, 68], [437, 228], [437, 318], [537, 418]];
 let at=$state(5);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 05　 /　City transit</small><h1>Coral</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Coral line">
 {#each Array(129) as _, i (i)}<circle cx={21+(i*241%554)} cy={i*i*227%554+26} r={2+i%7} fill="#f7eee2" opacity=".16"/>{/each}
 <path d="M31 190L278 68H553" stroke="#e08c64" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M117 513L117 336L278 175L278 68L437 228L437 318L537 418" fill="none" stroke-width="23" stroke="#eeb53e" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M117 513L117 336L278 175L278 68L437 228L437 318L537 418" fill="none" stroke="#9d352e" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#f7eee2':'#9d352e'} r={i===at?29:18} stroke="#f7eee2" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#9d352e':'#f7eee2'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#f7eee2" stroke-width="3"/>
 </svg>
 </article>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #9d352e l c h);color:#f7eee2;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Space Grotesk Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#f7eee2;color:#9d352e}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.18s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}main{justify-items:end;text-align:right}article{position:absolute;left:2vw;bottom:8dvh}svg{width:min(84dvh,53vw)}aside{width:37vw}}
</style>
