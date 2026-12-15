<script lang="ts">
  import '@fontsource-variable/unbounded';
 const stops=["Coal", "Strand", "Stone", "Tower", "Annex", "Studio", "Depot"],points=[[75, 260], [166, 169], [401, 169], [504, 272], [375, 401], [166, 401], [166, 248]];
 let at=$state(4);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 22　 /　City transit</small><h1>Amber</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Amber line">
 <g><path d="M291 19L502 117L553 394L329 585L69 434L48 143Z" fill="#bc6925"/><path d="M291 19L329 585L48 143ZM502 117L69 434L553 394Z" fill="#efb347"/><circle cx="264" cy="293" r="111" fill="#744238"/>{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><circle cx="300" cy="70" r="8" fill="#fbebbd"/></g>{/each}</g>
 <path d="M504 22V272L408 368V588" stroke="#89c29b" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M75 260L166 169L401 169L504 272L375 401L166 401L166 248" fill="none" stroke-width="23" stroke="#e18521" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M75 260L166 169L401 169L504 272L375 401L166 401L166 248" fill="none" stroke="#282a22" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#f0e2af':'#282a22'} r={i===at?29:18} stroke="#f0e2af" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#282a22':'#f0e2af'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#f0e2af" stroke-width="3"/>
 </svg>
 </article>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #282a22 l c h);color:#f0e2af;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Unbounded Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:0px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#f0e2af;color:#282a22}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.27s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}main{grid-template-columns:55% 45%;align-content:center}article{grid-row:span 2;grid-column:1}section{order:1;align-self:end}svg{width:min(82dvh,47vw)}aside{order:2;align-self:start}}
</style>
