<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a whale at sunset">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#282d57"/><stop offset=".72" stop-color="#ec6882"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#282d57"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="209" cy="189" r="77" fill="#fee59d"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#ec6882" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 431L-360 385L-240 415L-120 439L0 370L120 416L240 421L360 413L480 349L600 330L720 346L840 317L960 299L1080 341L1080 990" fill="#434383"/><path d="M-500 402H1160V980H-500" fill="#434383"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#fee59d" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><g class="tick"><path d="M165 451C300 455 248 266 366 229Q352 157 275 161Q362 96 400 205Q481 145 530 184Q443 180 400 260Q404 455 263 492" fill="#1c1937"/>
    <path d="M156 454Q304 471 360 369Q311 499 156 454" fill="#fee59d"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 604L-369 622L-257 548L-146 621L-34 567L77 531L189 543L300 567L411 490L523 551L634 528L746 492L857 469L969 513L1080 501L1080 990" fill="#1c1937"/></g>
 </svg>
 </section>
 <aside>
 <span>Paper journeys　　 14</span>
 <h1>Orca</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </aside>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fee59d l c h);background:#1c1937;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#1c1937}
 svg{display:block;width:100%;height:100%}
 aside{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#1c1937;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Bricolage Grotesque Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fee59d;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 aside{text-align:center}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}aside{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} section{inset:0 0 0 36%}aside{align-self:center;width:36%;box-sizing:border-box;padding:4vw}label{flex-direction:column;align-items:start}h1{font-size:8vw} aside{background:none}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.79s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
