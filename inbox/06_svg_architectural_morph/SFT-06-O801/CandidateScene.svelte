<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 const stops=["Comet", "Mill", "Archive", "Albion", "Silk", "Vale", "Union"],points=[[80, 390], [150, 320], [230, 320], [300, 250], [344, 250], [414, 180], [531, 180]];
 let at=$state(1);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 01　 /　City transit</small><h1>Crossrail</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Crossrail line">
 {#each Array(16) as _, i (i)}<path d={"M"+(i*39)+" 20v561M20 "+(i*39)+"h561"} stroke="#a5ecc0" opacity=".19"/>{/each}
 <path d="M22 250H300L423 127H590" stroke="#5468bb" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M80 390L150 320L230 320L300 250L344 250L414 180L531 180" fill="none" stroke-width="23" stroke="#fe5740" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M80 390L150 320L230 320L300 250L344 250L414 180L531 180" fill="none" stroke="#1b2536" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#a5ecc0':'#1b2536'} r={i===at?29:18} stroke="#a5ecc0" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#1b2536':'#a5ecc0'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#a5ecc0" stroke-width="3"/>
 </svg>
 </article>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #1b2536 l c h);color:#a5ecc0;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,11.0vw,13rem)/1 'Bricolage Grotesque Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:0px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#a5ecc0;color:#1b2536}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 0.82s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:5.666666666666667vw}article{position:absolute;right:0;top:5dvh}svg{width:min(90dvh,56vw)}footer{width:36vw}}
</style>
