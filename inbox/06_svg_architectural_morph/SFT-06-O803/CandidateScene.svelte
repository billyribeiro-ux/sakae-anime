<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 const stops=["Nest", "Islet", "Arbor", "Trove", "Harbor", "Gardens", "Pier"],points=[[88, 300], [219, 161], [367, 161], [480, 300], [365, 441], [201, 441], [88, 328]];
 let at=$state(3);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 03　 /　City transit</small><h1>Canary</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Canary line">
 {#each Array(28) as _, i (i)}<rect x={i%7*80+27} y={54+Math.floor(i/7)*133} width="54" height="97" fill="#171712" opacity=".12"/>{/each}
 <path d="M45 300H553" stroke="#337754" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M88 300L219 161L367 161L480 300L365 441L201 441L88 328" fill="none" stroke-width="23" stroke="#cc4221" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M88 300L219 161L367 161L480 300L365 441L201 441L88 328" fill="none" stroke="#ffcc47" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#171712':'#ffcc47'} r={i===at?29:18} stroke="#171712" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#ffcc47':'#171712'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#171712" stroke-width="3"/>
 </svg>
 </figure>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #ffcc47 l c h);color:#171712;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,16.5vw,13rem)/1 'Rethink Sans Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#171712;color:#ffcc47}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.0s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:8.5vw}header,footer{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:60dvh}}
</style>
