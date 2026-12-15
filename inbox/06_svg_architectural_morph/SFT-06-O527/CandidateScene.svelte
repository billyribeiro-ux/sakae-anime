<script lang="ts">
  import '@fontsource-variable/unbounded';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a water tower at daybreak">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#ed9a83"/><stop offset=".72" stop-color="#fdd8b2"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#ed9a83"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="401" cy="267" r="72" fill="#ffffd7"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#fdd8b2" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 507L-382 511L-285 430L-188 476L-90 478L8 410L105 496L202 385L300 389L398 394L495 323L592 254L690 340L788 358L885 223L982 209L1080 351L1080 990" fill="#b2554f"/><path d="M-480 990L-480 504L-376 462L-272 494L-168 457L-64 456L40 513L144 448L248 437L352 426L456 390L560 446L664 426L768 423L872 435L976 418L1080 443L1080 990" fill="#20243d"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M220 211H378V322L306 358L220 319" fill="#20243d"/>
    <path d="M285 177L399 212H203" fill="#20243d"/>
    <path d="M229 309L215 452H231L248 307" fill="#20243d"/>
    <path d="M356 311L383 452H369L341 329" fill="#20243d"/>
    <path d="M241 234H356V251H241" fill="#ffffd7"/><g class="tick">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#20243d" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 552L-350 613L-220 546L-90 614L40 609L170 534L300 577L430 559L560 519L690 484L820 478L950 466L1080 533L1080 990" fill="#20243d"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(-187+i*68)+" "+(565+i*-13)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#20243d"/>
    <path d="M-4 2V20H4V0" fill="#20243d"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(513+i*68)+" "+(552+i*9)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#20243d"/>
    <path d="M-4 2V20H4V0" fill="#20243d"/></g>{/each}<path d="M-500 493Q295 600 1100 472V899H-500" fill="#b2554f"/></g>
 </svg>
 </div>
 <article>
 <span>Paper journeys　　 27</span>
 <h1>Terra</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </article>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ffffd7 l c h);background:#20243d;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#20243d}
 svg{display:block;width:100%;height:100%}
 article{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#20243d;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Unbounded Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ffffd7;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 div{inset:3vw 3vw 20dvh}article{gap:.5em}
 @media(min-width:800px) and (orientation:landscape){div{inset:0}article{background:none}h1{font-size:min(11vw,18dvh)} article{align-self:start;justify-self:end;text-align:right;background:#20243d;padding:2.4vw}h1{font-size:6.4vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.7300000000000004s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
