<script lang="ts">
  import '@fontsource-variable/newsreader';
 const stops=["Treetop", "Orchard", "Root", "Valley", "Prairie", "Bloom", "Hill"],points=[[289, 52], [289, 177], [156, 310], [156, 410], [313, 410], [429, 294], [429, 510]];
 let at=$state(3);
 function next(dir:number){at=(at+dir+stops.length)%stops.length}
</script>
<main>
 <header><small>Line 09　 /　City transit</small><h1>Eden</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Eden line">
 <path d="M0 311Q96 93 308 306T600 294" stroke="#479f77" stroke-width="65" fill="none" opacity=".3"/>
 <path d="M156 45V561" stroke="#479f77" fill="none" stroke-width="15" stroke-linecap="round"/>
 <path d="M289 52L289 177L156 310L156 410L313 410L429 294L429 510" fill="none" stroke-width="23" stroke="#c6351c" stroke-linecap="round" stroke-linejoin="round"/>
 <path class="dash" d="M289 52L289 177L156 310L156 410L313 410L429 294L429 510" fill="none" stroke="#d6eba2" stroke-width="8" stroke-dasharray="7 36"/>
 {#each points as pair,i (i)}
 <g transform={'translate('+pair.join(' ')+')'}>
 <circle fill={i===at?'#112f26':'#d6eba2'} r={i===at?29:18} stroke="#112f26" stroke-width="4"/>
 <text y="6" text-anchor="middle" font-size="19" fill={i===at?'#d6eba2':'#112f26'}>{i+1}</text>
 </g>
 {/each}
 <circle class="ping" r="39" cx={points[at][0]} cy={points[at][1]} fill="none" stroke="#112f26" stroke-width="3"/>
 </svg>
 </article>
 <footer><output>0{at+1}　{stops[at]}</output><div><button aria-label="Previous stop" onclick={()=>next(-1)}>←</button><button aria-label="Next stop" onclick={()=>next(1)}>→</button></div></footer>
</main>
<style>
 main{position:relative;min-height:100dvh;box-sizing:border-box;display:grid;align-content:space-between;gap:2dvh;padding:5dvh 6vw;background:oklch(from #d6eba2 l c h);color:#112f26;font:560 15px system-ui;overflow:clip}
 h1{font:570 clamp(3rem,20vw,13rem)/1 'Newsreader Variable',serif;margin:.22em 0 0;letter-spacing:-.05em}
 small{font:500 12px monospace;text-transform:uppercase;letter-spacing:.09em}
 article{display:grid;place-items:center;margin:0}
 svg{display:block;width:min(90vw,53dvh);overflow:visible}
 footer{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:space-between;border-top:2px solid;padding-top:1em}
 output{font-size:clamp(1.2rem,2.5vw,3.6rem);letter-spacing:-.04em}
 div{display:flex;gap:.44rem}button{border:1.5px solid;font:500 26px system-ui;background:transparent;color:inherit;width:54px;height:54px;cursor:pointer;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#112f26;color:#d6eba2}}
 @media(prefers-reduced-motion:no-preference){.dash{animation:ride 0.82s linear infinite}.ping{animation:ring 2s ease-out infinite}
 @keyframes ride{to{stroke-dashoffset:-172}}
 @keyframes ring{from{r:28px;opacity:1}to{r:57px;opacity:0}}}
 @media(min-width:875px) and (orientation:landscape){h1{font-size:11vw}main{align-content:center;gap:3em}article{position:absolute;right:4vw;top:8dvh}svg{width:min(84dvh,50vw)}footer{width:31vw;flex-direction:column;align-items:start}}
</style>
