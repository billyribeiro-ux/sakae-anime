<script lang="ts">
  import '@fontsource-variable/unbounded';
 const stops=["Reef", "Bank", "Grotto", "Beach", "Forum", "Expo", "Cape"],points=[[33, 253], [129, 349], [221, 349], [318, 252], [421, 252], [478, 309], [570, 309]];
 let at=$state(6);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 12　 /　City transit</small><h1>Tidal</h1></section>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Tidal line">
 <g><path d="M4 194Q145 99 296 198T596 183V519H4Z" fill="#4ca9b5"/><circle cx="414" cy="146" r="95" fill="#ef864a"/>{#each Array(6) as _, i (i)}<path d={"M9 "+(237+i*42)+"q150 -76 288 0t294 -12"} fill="none" stroke="#fffbcc" stroke-width="8"/>{/each}<path d="M207 31V161H76ZM224 88V161H286ZM62 175H302L275 201H90Z" fill="#213852"/></g>
 <path d="M318 22V252L222 348V588" stroke="#ef6544" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M33 253L129 349L221 349L318 252L421 252L478 309L570 309" fill="none" stroke-width="23" stroke="#167fa4" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M33 253L129 349L221 349L318 252L421 252L478 309L570 309" fill="none" stroke="#f1e9cc" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#132541':'#f1e9cc'} r={i===at?29:18} stroke="#132541" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#f1e9cc':'#132541'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#132541" stroke-width="3"/>
 </svg>
 </figure>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #f1e9cc l c h);color:#132541;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Unbounded Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#132541;color:#f1e9cc}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.09s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}main{grid-template-columns:55% 45%;align-content:center}figure{grid-row:span 2;grid-column:1}section{order:1;align-self:end}svg{width:min(82dvh,47vw)}aside{order:2;align-self:start}}
</style>
