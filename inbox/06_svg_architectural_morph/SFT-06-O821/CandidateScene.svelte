<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 const stops=["Glass", "Birch", "Pines", "Creek", "Lake", "Vine", "Gardens"],points=[[208, 43], [208, 207], [82, 333], [224, 475], [382, 475], [496, 361], [496, 164]];
 let at=$state(3);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 21　 /　City transit</small><h1>Violet</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Violet line">
 <g>{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><ellipse cx="300" cy="165" rx="107" ry="143" fill="#be7ba7"/></g>{/each}{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 300 300)"}><path d="M300 68V206" fill="none" stroke="#74395c" stroke-width="9"/></g>{/each}<circle cx="300" cy="300" r="95" fill="#f1dec0"/></g>
 <path d="M22 475H224L347 352H590" stroke="#7f8ebb" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M208 43L208 207L82 333L224 475L382 475L496 361L496 164" fill="none" stroke-width="23" stroke="#f87d55" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M208 43L208 207L82 333L224 475L382 475L496 361L496 164" fill="none" stroke="#382239" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#e7bded':'#382239'} r={i===at?29:18} stroke="#e7bded" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#382239':'#e7bded'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#e7bded" stroke-width="3"/>
 </svg>
 </article>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #382239 l c h);color:#e7bded;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,16.5vw,13rem)/1 'Bricolage Grotesque Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#e7bded;color:#382239}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.18s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:8.5vw}article{position:absolute;right:0;top:5dvh}svg{width:min(90dvh,56vw)}footer{width:36vw}}
</style>
