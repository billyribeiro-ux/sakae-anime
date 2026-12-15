<script lang="ts">
  import '@fontsource-variable/unbounded';
 const stops=["Day", "Zenith", "Fields", "Studios", "Dusk", "East", "Lane"],points=[[55, 114], [167, 226], [167, 409], [305, 409], [442, 272], [442, 89], [528, 175]];
 let at=$state(2);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <section><small>Line 20　 /　City transit</small><h1>Helio</h1></section>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Helio line">
 <g>{#each Array(22) as _, i (i)}<g transform={"rotate(" + i * 16.3636 + " 300 300)"}><path d="M300 9V123" fill="none" stroke="#ef864b" stroke-width="24"/></g>{/each}<circle cx="300" cy="300" r="158" fill="#f3b834"/>{#each Array(6) as _, i (i)}<path d={"M177 "+(253+i*19)+"h244"} stroke="#f5da72" stroke-width="4"/>{/each}</g>
 <path d="M31 531L305 409H553" stroke="#57a3aa" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M55 114L167 226L167 409L305 409L442 272L442 89L528 175" fill="none" stroke-width="23" stroke="#e14831" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M55 114L167 226L167 409L305 409L442 272L442 89L528 175" fill="none" stroke="#f6f2e4" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#2e343c':'#f6f2e4'} r={i===at?29:18} stroke="#2e343c" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#f6f2e4':'#2e343c'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#2e343c" stroke-width="3"/>
 </svg>
 </figure>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #f6f2e4 l c h);color:#2e343c;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,19.8vw,13rem)/1 'Unbounded Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:12px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#2e343c;color:#f6f2e4}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.09s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:10.2vw}main{justify-items:end;text-align:right}figure{position:absolute;left:2vw;bottom:8dvh}svg{width:min(84dvh,53vw)}footer{width:37vw}}
</style>
