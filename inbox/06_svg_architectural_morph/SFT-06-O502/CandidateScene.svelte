<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a winter chapel at the fjord">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#8fbbc6"/><stop offset=".72" stop-color="#d8eae6"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#8fbbc6"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="182" cy="212" r="147" fill="#fff6d4"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#d8eae6" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 390L-338 485L-196 461L-55 379L87 449L229 456L371 400L513 400L655 228L796 345L938 327L1080 379L1080 990" fill="#50839a"/><path d="M-500 402H1160V980H-500" fill="#50839a"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#fff6d4" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><path d="M187 431V317L288 248L410 323V431" fill="#182a40"/>
    <path d="M250 416V244L219 208L173 244V415" fill="#fff6d4"/>
    <path d="M190 247L216 133L245 247" fill="#182a40"/>
    <path d="M207 268h14v37h-14" fill="#50839a"/>{#each Array(6) as _, i (i)}<g transform={"translate("+(256+i*16)+" "+(331+i*0)+")"}><path d="M0 0h9v15h-9" fill="#fff6d4"/></g>{/each}<g class="sail">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#182a40" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 583L-350 621L-220 613L-90 594L40 579L170 538L300 509L430 500L560 490L690 514L820 482L950 477L1080 492L1080 990" fill="#182a40"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(-187+i*68)+" "+(565+i*-13)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#182a40"/>
    <path d="M-4 2V20H4V0" fill="#182a40"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(513+i*68)+" "+(552+i*9)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#182a40"/>
    <path d="M-4 2V20H4V0" fill="#182a40"/></g>{/each}</g>
 </svg>
 </section>
 <aside>
 <span>Paper journeys　　 02</span>
 <h1>Skerry</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </aside>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fff6d4 l c h);background:#182a40;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#182a40}
 svg{display:block;width:100%;height:100%}
 aside{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#182a40;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Space Grotesk Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fff6d4;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 aside{text-align:center}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}aside{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} section{inset:0 0 0 36%}aside{align-self:center;width:36%;box-sizing:border-box;padding:4vw}label{flex-direction:column;align-items:start}h1{font-size:8vw} aside{background:none}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.7300000000000004s alternate infinite ease-in-out}
 
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
