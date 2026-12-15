<script lang="ts">
  import '@fontsource-variable/archivo';
 const stops=["Mines", "Glade", "Quarry", "Lock", "Crown", "Baths", "Hill"],points=[[66, 134], [233, 301], [233, 407], [376, 407], [458, 325], [458, 244], [544, 158]];
 let at=$state(4);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 16　 /　City transit</small><h1>Silica</h1></section>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Silica line">
 <g><path d="M20 267L168 44L319 174L394 74L579 214L400 555L213 487Z" fill="#c8794c"/><path d="M20 267L319 174L213 487ZM319 174L394 74L579 214Z" fill="#86452e"/><path d="M20 267L168 44L319 174ZM319 174L579 214L400 555Z" fill="#76434f"/><path d="M168 44L213 487L319 174L400 555" fill="none" stroke="#b68881" stroke-width="5"/></g>
 <path d="M22 407H376L499 284H590" stroke="#be6548" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M66 134L233 301L233 407L376 407L458 325L458 244L544 158" fill="none" stroke-width="23" stroke="#fdba53" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M66 134L233 301L233 407L376 407L458 325L458 244L544 158" fill="none" stroke="#31211e" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#96d5e2':'#31211e'} r={i===at?29:18} stroke="#96d5e2" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#31211e':'#96d5e2'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#96d5e2" stroke-width="3"/>
 </svg>
 </figure>
 <aside><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></aside>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #31211e l c h);color:#96d5e2;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,16.5vw,13rem)/1 'Archivo Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 aside{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:0px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#96d5e2;color:#31211e}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.45s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:8.5vw}figure{position:absolute;right:0;top:5dvh}svg{width:min(90dvh,56vw)}aside{width:36vw}}
</style>
