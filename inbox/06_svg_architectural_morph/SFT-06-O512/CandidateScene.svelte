<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a sailboat in the swell">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#207689"/><stop offset=".72" stop-color="#74bdba"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#207689"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="273" cy="255" r="122" fill="#f9eed4"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#74bdba" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 528L-338 489L-196 605L-55 531L87 446L229 359L371 406L513 290L655 328L796 133L938 350L1080 391L1080 990" fill="#23526e"/><path d="M-500 402H1160V980H-500" fill="#23526e"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#f9eed4" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><g class="tick"><path d="M159 418H418L383 452H209" fill="#111a33"/>
    <path d="M295 418V134H303V431" fill="#111a33"/>
    <path d="M290 137L176 398H290" fill="#f9eed4"/>
    <path d="M308 166Q384 214 389 389L308 403" fill="#f9eed4"/>
    <path d="M302 138L370 154L302 173" fill="#111a33"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 540L-350 563L-220 587L-90 555L40 562L170 523L300 523L430 493L560 521L690 495L820 519L950 490L1080 501L1080 990" fill="#111a33"/></g>
 </svg>
 </div>
 <footer>
 <span>Paper journeys　　 12</span>
 <h1>Kelp</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </footer>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #f9eed4 l c h);background:#111a33;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#111a33}
 svg{display:block;width:100%;height:100%}
 footer{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#111a33;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Space Grotesk Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#f9eed4;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){div{inset:0}footer{background:none}h1{font-size:min(11vw,18dvh)} div{inset:0 28% 0 0}footer{justify-self:end;text-align:end;align-self:center;padding:3vw;max-width:22vw;justify-items:end}h1{writing-mode:vertical-rl;font-size:12dvh}label{flex-direction:column}input{width:17vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.7300000000000004s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
