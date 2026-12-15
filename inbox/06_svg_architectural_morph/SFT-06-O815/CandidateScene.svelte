<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 const stops=["Letters", "Arcade", "Mill", "Harbor", "Guild", "Court", "Leaf"],points=[[163, 137], [163, 496], [410, 496], [410, 350], [280, 350], [280, 203], [412, 71]];
 let at=$state(3);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 15　 /　City transit</small><h1>Parcel</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Parcel line">
 <g><rect x="39" y="74" width="522" height="449" rx="6" fill="#eee9d1"/><path d="M40 76L303 372L562 76Z" fill="#fff9e9"/><path d="M40 522L214 268M360 286L561 522M41 94L301 344L559 94" fill="none" stroke="#bc805a" stroke-width="9"/><rect x="441" y="93" width="88" height="105" rx="0" fill="#343556"/><circle cx="484" cy="145" r="31" fill="#ffa03c"/>{#each Array(4) as _, i (i)}<path d={"M111 "+(133+i*14)+"h199"} stroke="#e5c59c" stroke-width="4"/>{/each}</g>
 <path d="M31 472L410 350H553" stroke="#3c7a8e" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M163 137L163 496L410 496L410 350L280 350L280 203L412 71" fill="none" stroke-width="23" stroke="#bf392c" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M163 137L163 496L410 496L410 350L280 350L280 203L412 71" fill="none" stroke="#fbdd6c" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#1a2737':'#fbdd6c'} r={i===at?29:18} stroke="#1a2737" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#fbdd6c':'#1a2737'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#1a2737" stroke-width="3"/>
 </svg>
 </figure>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #fbdd6c l c h);color:#1a2737;font:560 15px system-ui;overflow:clip}
 h1{font:730 clamp(3rem,16.5vw,13rem)/1 'Space Grotesk Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 figure{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#1a2737;color:#fbdd6c}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 1.36s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:8.5vw}main{justify-items:end;text-align:right}figure{position:absolute;left:2vw;bottom:8dvh}svg{width:min(84dvh,53vw)}footer{width:37vw}}
</style>
