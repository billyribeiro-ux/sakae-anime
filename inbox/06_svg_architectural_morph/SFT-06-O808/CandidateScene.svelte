<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 const stops=["Circle", "Lens", "Fair", "Show", "Court", "Pasture", "Portal"],points=[[83, 124], [472, 124], [472, 253], [310, 415], [232, 415], [140, 323], [140, 227]];
 let at=$state(2);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 08　 /　City transit</small><h1>Optix</h1></section>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Optix line">
 <g><circle cx="300" cy="300" r="294" fill="#ff7c4f"/><circle cx="300" cy="300" r="259" fill="#fdac9f"/><circle cx="300" cy="300" r="223" fill="#ffdccf"/><circle cx="300" cy="300" r="185" fill="#8f7bc2"/><circle cx="300" cy="300" r="131" fill="#e0acd0"/><circle cx="300" cy="300" r="67" fill="#492548"/></g>
 <path d="M45 415H553" stroke="#956fac" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M83 124L472 124L472 253L310 415L232 415L140 323L140 227" fill="none" stroke-width="23" stroke="#9b2847" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M83 124L472 124L472 253L310 415L232 415L140 323L140 227" fill="none" stroke="#ebc9d1" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#351d44':'#ebc9d1'} r={i===at?29:18} stroke="#351d44" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#ebc9d1':'#351d44'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#351d44" stroke-width="3"/>
 </svg>
 </figure>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #ebc9d1 l c h);color:#351d44;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Plus Jakarta Sans Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#351d44;color:#ebc9d1}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.45s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}section,footer{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:60dvh}}
</style>
