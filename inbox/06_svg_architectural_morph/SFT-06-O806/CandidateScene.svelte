<script lang="ts">
  import '@fontsource-variable/archivo';
 const stops=["Jetty", "South", "Ferry", "Opera", "Ribbon", "Creek", "Pine"],points=[[42, 397], [133, 306], [133, 171], [305, 343], [477, 171], [477, 333], [544, 400]];
 let at=$state(6);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 06　 /　City transit</small><h1>Delta</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Delta line">
 <g transform="rotate(16 300 300)">
  <rect x="78" y="18" width="444" height="568" fill="#f9eccb"/>
  <rect x="100" y="42" width="400" height="480" fill="#66c4c0"/>
  <path d="M100 42H362Q141 156 277 311L100 480ZM500 510L349 390L453 321L500 350Z" fill="#377865"/>
  <path d="M500 42V276L322 333L277 234L320 136Z M246 421L296 342L409 493L264 512Z" fill="#154035"/>
  <path d="M107 392L131 281L188 290L205 335Z M405 171L456 62L496 113L488 244Z" fill="#abc279"/>
  {#each Array(3) as _,i (i)}<path d={"M113 "+(541+i*9)+"h230"} stroke="#377865" stroke-width="4"/>{/each}
  <circle cx="454" cy="549" r="17" fill="#dc5948"/>
 </g>
 <path d="M22 343H305L428 220H590" stroke="#80aca6" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M42 397L133 306L133 171L305 343L477 171L477 333L544 400" fill="none" stroke-width="23" stroke="#fba133" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M42 397L133 306L133 171L305 343L477 171L477 333L544 400" fill="none" stroke="#193e37" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#e0f1ce':'#193e37'} r={i===at?29:18} stroke="#e0f1ce" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#193e37':'#e0f1ce'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#e0f1ce" stroke-width="3"/>
 </svg>
 </article>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #193e37 l c h);color:#e0f1ce;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Archivo Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#e0f1ce;color:#193e37}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.27s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}article{position:absolute;right:0;top:5dvh}svg{width:min(90dvh,56vw)}aside{width:36vw}}
</style>
