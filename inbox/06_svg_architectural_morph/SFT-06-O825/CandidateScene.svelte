<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 const stops=["Books", "Chapel", "Museum", "Garden", "Castle", "Quill", "Close"],points=[[88, 108], [195, 215], [195, 414], [424, 414], [520, 318], [520, 199], [367, 199]];
 let at=$state(1);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 25　 /　City transit</small><h1>Fable</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Fable line">
 <g><path d="M15 93Q150 39 300 102Q421 44 586 86V497Q452 449 300 525Q163 451 15 499Z" fill="#312043"/><path d="M31 49Q140 21 300 81Q430 22 569 53V461Q415 415 300 497Q169 405 31 463Z" fill="#fce9bb"/>{#each Array(9) as _, i (i)}<path d={"M56 "+(89+i*38)+"h189"} stroke="#d5aa96" stroke-width="4"/>{/each}{#each Array(9) as _, i (i)}<path d={"M340 "+(89+i*38)+"h189"} stroke="#d5aa96" stroke-width="4"/>{/each}<path d="M300 83V493" fill="none" stroke="#905450" stroke-width="6"/><path d="M389 45L389 131L424 102L448 128V36Z" fill="#d85350"/></g>
 <path d="M31 536L424 414H553" stroke="#f2e1b4" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M88 108L195 215L195 414L424 414L520 318L520 199L367 199" fill="none" stroke-width="23" stroke="#583e86" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M88 108L195 215L195 414L424 414L520 318L520 199L367 199" fill="none" stroke="#e9aba6" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#221d30':'#e9aba6'} r={i===at?29:18} stroke="#221d30" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#e9aba6':'#221d30'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#221d30" stroke-width="3"/>
 </svg>
 </article>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #e9aba6 l c h);color:#221d30;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Space Grotesk Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:0px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#221d30;color:#e9aba6}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 0.82s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}main{justify-items:end;text-align:right}article{position:absolute;left:2vw;bottom:8dvh}svg{width:min(84dvh,53vw)}footer{width:37vw}}
</style>
