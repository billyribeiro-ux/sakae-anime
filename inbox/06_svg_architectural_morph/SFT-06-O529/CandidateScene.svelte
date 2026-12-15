<script lang="ts">
  import '@fontsource-variable/fraunces';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a suspension bridge in haze">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#566885"/><stop offset=".72" stop-color="#ef9b7d"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#566885"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="223" cy="214" r="147" fill="#fdf0ca"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#ef9b7d" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 465L-393 476L-307 402L-220 450L-133 388L-47 387L40 539L127 479L213 453L300 407L387 282L473 384L560 351L647 268L733 358L820 245L907 210L993 260L1080 339L1080 990" fill="#8e5977"/><path d="M-500 402H1160V980H-500" fill="#8e5977"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#fdf0ca" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><path d="M157 418V142H183V418" fill="#212135"/>
    <path d="M411 418V142H432V418" fill="#212135"/>
    <path d="M-334 355H954V374H-334" fill="#212135"/>
    <path fill="none" d="M-430 132Q-20 452 169 159Q308 444 421 159Q684 448 960 127" stroke="#212135" stroke-width="8"/>{#each Array(17) as _, i (i)}<g transform={"translate("+(180+i*14)+" "+(192+i*0)+")"}><path d="M0 0V355H3V0" fill="#212135"/></g>{/each}<g class="sail">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#212135" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 545L-369 606L-257 583L-146 576L-34 583L77 583L189 526L300 513L411 493L523 540L634 513L746 500L857 480L969 468L1080 505L1080 990" fill="#212135"/></g>
 </svg>
 </section>
 <header>
 <span>Paper journeys　　 29</span>
 <h1>Riva</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fdf0ca l c h);background:#212135;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#212135}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#212135;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Fraunces Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fdf0ca;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 header{text-align:right}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}header{background:none}h1{font-size:min(11vw,18dvh)} header{grid-template-columns:1fr auto;align-items:end;background:linear-gradient(transparent,#212135 46%);padding-top:9dvh}h1{font-size:8vw}span{grid-row:2}label{grid-row:1;grid-column:2;padding:.2em 1em;background:#212135}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.79s alternate infinite ease-in-out}
 
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
