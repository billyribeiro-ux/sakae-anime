<script lang="ts">
  import '@fontsource-variable/fraunces';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a plane crossing the hills">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#79beb6"/><stop offset=".72" stop-color="#ffc180"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#79beb6"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="406" cy="170" r="138" fill="#fff8e5"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#ffc180" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 504L-350 468L-220 505L-90 530L40 334L170 346L300 322L430 394L560 385L690 318L820 353L950 348L1080 224L1080 990" fill="#66506a"/><path d="M-480 990L-480 526L-338 469L-196 461L-55 497L87 488L229 441L371 402L513 394L655 423L796 453L938 368L1080 384L1080 990" fill="#1c2639"/></g>
 <g transform={'translate('+distance+' 0)'}><g class="sail"><path d="M-68 308L234 246V253L-68 339" fill="#fff8e5"/>
    <path d="M177 204L287 218L385 166L416 172L347 214Q462 181 454 223L312 258L257 345L221 349L245 263L187 257" fill="#1c2639"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 558L-360 555L-240 618L-120 545L0 607L120 554L240 536L360 564L480 507L600 483L720 468L840 521L960 515L1080 499L1080 990" fill="#1c2639"/></g>
 </svg>
 </section>
 <article>
 <span>Paper journeys　　 23</span>
 <h1>Sora</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </article>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fff8e5 l c h);background:#1c2639;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#1c2639}
 svg{display:block;width:100%;height:100%}
 article{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#1c2639;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Fraunces Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fff8e5;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 article{text-align:right}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}article{background:none}h1{font-size:min(11vw,18dvh)} article{grid-template-columns:1fr auto;align-items:end;background:linear-gradient(transparent,#1c2639 46%);padding-top:9dvh}h1{font-size:8vw}span{grid-row:2}label{grid-row:1;grid-column:2;padding:.2em 1em;background:#1c2639}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.2600000000000002s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
