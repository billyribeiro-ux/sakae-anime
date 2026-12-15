<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="arches of red sandstone">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#4a7093"/><stop offset=".72" stop-color="#efc270"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#4a7093"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="390" cy="252" r="95" fill="#fcc378"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#efc270" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 414L-338 489L-196 535L-55 373L87 421L229 476L371 266L513 228L655 351L796 221L938 248L1080 211L1080 990" fill="#963b2d"/><path d="M-480 990L-480 523L-324 490L-168 528L-12 448L144 454L300 492L456 406L612 417L768 397L924 403L1080 452L1080 990" fill="#351d2a"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M-250 543L55 250Q124 126 283 159L452 120L572 317L651 483H452Q350 102 216 343L141 533" fill="#351d2a"/>
    <path d="M42 290L224 204H396Q248 196 170 413L105 507H-85" fill="#963b2d"/><g class="sail">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#351d2a" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 539L-350 546L-220 619L-90 559L40 558L170 594L300 573L430 541L560 530L690 547L820 509L950 527L1080 498L1080 990" fill="#351d2a"/><path d="M-500 493Q295 600 1100 472V899H-500" fill="#963b2d"/></g>
 </svg>
 </figure>
 <section>
 <span>Paper journeys　　 22</span>
 <h1>Mesa</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </section>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fcc378 l c h);background:#351d2a;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#351d2a}
 svg{display:block;width:100%;height:100%}
 section{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#351d2a;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Space Grotesk Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fcc378;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 figure{inset:4vw 4vw 24dvh;border-radius:45vw 45vw 0 0}
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}section{background:none}h1{font-size:min(11vw,18dvh)} figure{inset:4vw 45% 4vw 6vw;border-radius:50% 50% 0 0}section{align-self:center;justify-self:end}h1{font-size:8vw}label{flex-direction:column}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.7300000000000004s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
