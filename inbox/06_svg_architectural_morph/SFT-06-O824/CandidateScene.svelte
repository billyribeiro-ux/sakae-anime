<script lang="ts">
  import '@fontsource-variable/fraunces';
 const stops=["Fork", "Ash", "Meter", "Spire", "Fold", "Loop", "Glass"],points=[[76, 469], [186, 359], [186, 173], [433, 173], [433, 275], [292, 275], [292, 495]];
 let at=$state(6);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 24　 /　City transit</small><h1>Trace</h1></section>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Trace line">
 <g><rect x="67" y="71" width="447" height="451" rx="51" fill="#3a5e64"/>{#each Array(10) as _, i (i)}<path d={"M"+(i*43+100)+" 21v51m0 447v54 M11 "+(i*43+101)+"h54m450 0h60"} stroke="#6da582" stroke-width="17"/>{/each}<rect x="118" y="120" width="347" height="356" rx="0" fill="#0f3131"/>{#each Array(8) as _, i (i)}<path d={"M179 "+(149+i*40)+"h211"} stroke="#1e5568" stroke-width="4"/>{/each}</g>
 <path d="M433 45V561" stroke="#ea9757" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M76 469L186 359L186 173L433 173L433 275L292 275L292 495" fill="none" stroke-width="23" stroke="#999aff" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M76 469L186 359L186 173L433 173L433 275L292 275L292 495" fill="none" stroke="#071e24" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#a2f4e0':'#071e24'} r={i===at?29:18} stroke="#a2f4e0" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#071e24':'#a2f4e0'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#a2f4e0" stroke-width="3"/>
 </svg>
 </figure>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #071e24 l c h);color:#a2f4e0;font:560 15px system-ui;overflow:clip}
 h1{font:570 clamp(3rem,19.8vw,13rem)/1 'Fraunces Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#a2f4e0;color:#071e24}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.45s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}main{align-content:center;gap:3em}figure{position:absolute;right:4vw;top:8dvh}svg{width:min(84dvh,50vw)}aside{width:31vw;flex-direction:column;align-items:start}}
</style>
