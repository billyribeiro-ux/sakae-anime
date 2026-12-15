<script lang="ts">
  import '@fontsource-variable/newsreader';
 const stops=["North", "Yard", "Junction", "Koi", "Quay", "Market", "Fields"],points=[[124, 137], [238, 137], [352, 251], [454, 251], [454, 365], [307, 512], [127, 512]];
 let at=$state(1);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 19　 /　City transit</small><h1>Saffron</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Saffron line">
 <path d="M0 311Q96 93 308 306T600 294" stroke="#ce5838" stroke-width="65" fill="none" opacity=".3"/>
 <path d="M454 45V561" stroke="#ce5838" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M124 137L238 137L352 251L454 251L454 365L307 512L127 512" fill="none" stroke-width="23" stroke="#f6f2e6" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M124 137L238 137L352 251L454 251L454 365L307 512L127 512" fill="none" stroke="#842638" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#f6cf8c':'#842638'} r={i===at?29:18} stroke="#f6cf8c" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#842638':'#f6cf8c'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#f6cf8c" stroke-width="3"/>
 </svg>
 </figure>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #842638 l c h);color:#f6cf8c;font:560 15px system-ui;overflow:clip}
 h1{font:570 clamp(3rem,14.142857142857142vw,13rem)/1 'Newsreader Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:0px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#f6cf8c;color:#842638}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.0s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:7.285714285714286vw}main{align-content:center;gap:3em}figure{position:absolute;right:4vw;top:8dvh}svg{width:min(84dvh,50vw)}footer{width:31vw;flex-direction:column;align-items:start}}
</style>
