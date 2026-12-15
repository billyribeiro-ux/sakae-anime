<script lang="ts">
  import '@fontsource-variable/syne';
 const stops=["Lunar", "Rock", "Summit", "Museum", "Forge", "Works", "Spring"],points=[[55, 321], [169, 321], [316, 174], [392, 98], [392, 349], [302, 439], [506, 439]];
 let at=$state(5);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 17　 /　City transit</small><h1>Spur</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Spur line">
 <g><circle cx="314" cy="218" r="208" fill="#f8c66e"/><path d="M-6 489L167 113L285 312L400 197L599 489Z" fill="#35577a"/><path d="M148 489L290 232L385 386L461 285L608 489Z" fill="#07213f"/><path d="M138 178L167 113L221 205L173 179L154 196Z M258 295L290 232L331 304L288 278Z" fill="#f1eece"/>{#each Array(3) as _, i (i)}<path d={"M32 "+(509+i*22)+"h531"} stroke="#588c9c" stroke-width="4"/>{/each}</g>
 <path d="M392 22V98L296 194V588" stroke="#59b486" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M55 321L169 321L316 174L392 98L392 349L302 439L506 439" fill="none" stroke-width="23" stroke="#f9762e" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M55 321L169 321L316 174L392 98L392 349L302 439L506 439" fill="none" stroke="#153862" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#e6eeeb':'#153862'} r={i===at?29:18} stroke="#e6eeeb" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#153862':'#e6eeeb'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#e6eeeb" stroke-width="3"/>
 </svg>
 </article>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #153862 l c h);color:#e6eeeb;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,20vw,13rem)/1 'Syne Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#e6eeeb;color:#153862}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 0.82s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:11vw}main{grid-template-columns:55% 45%;align-content:center}article{grid-row:span 2;grid-column:1}header{order:1;align-self:end}svg{width:min(82dvh,47vw)}aside{order:2;align-self:start}}
</style>
