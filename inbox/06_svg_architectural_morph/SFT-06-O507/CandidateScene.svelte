<script lang="ts">
  import '@fontsource-variable/unbounded';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="white stairs above a courtyard">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#00a5ad"/><stop offset=".72" stop-color="#e79b41"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#00a5ad"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="324" cy="172" r="129" fill="#fff3c8"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#e79b41" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 433L-382 494L-285 417L-188 478L-90 403L8 388L105 362L202 444L300 356L398 337L495 395L592 381L690 280L788 356L885 291L982 248L1080 269L1080 990" fill="#b85232"/><path d="M-480 990L-480 497L-382 457L-285 467L-188 514L-90 532L8 459L105 446L202 426L300 478L398 433L495 428L592 420L690 382L788 397L885 401L982 403L1080 458L1080 990" fill="#112d34"/></g>
 <g transform={'translate('+distance+' 0)'}>{#each Array(11) as _, i (i)}<g transform={"translate("+(127+i*32)+" "+(482+i*-20)+")"}><path d="M0 0h48v130h-48" fill="#fff3c8"/></g>{/each}<path d="M160 479V213Q295 81 431 213V295H394V217Q300 145 207 219V479" fill="#112d34"/>
    <path d="M256 443V311Q307 236 355 311V430" fill="#112d34"/><g class="tick">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#112d34" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 537L-350 615L-220 579L-90 619L40 546L170 561L300 557L430 509L560 500L690 517L820 540L950 500L1080 475L1080 990" fill="#112d34"/></g>
 </svg>
 </figure>
 <article>
 <span>Paper journeys　　 07</span>
 <h1>Paseo</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </article>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fff3c8 l c h);background:#112d34;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#112d34}
 svg{display:block;width:100%;height:100%}
 article{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#112d34;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Unbounded Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fff3c8;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}article{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} article{grid-template-columns:1fr auto;align-items:end}span{grid-column:1/-1}label{padding:.5em 1.4em;background:#112d34}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.7300000000000004s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
