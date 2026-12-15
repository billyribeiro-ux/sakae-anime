<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a grass roof observatory">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#364e47"/><stop offset=".72" stop-color="#c1c965"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#364e47"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="375" cy="212" r="94" fill="#ffea9c"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#c1c965" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 477L-360 580L-240 424L-120 472L0 453L120 438L240 376L360 363L480 421L600 238L720 343L840 289L960 244L1080 384L1080 990" fill="#4b704e"/><path d="M-480 990L-480 471L-350 459L-220 522L-90 505L40 469L170 448L300 491L430 452L560 458L690 375L820 399L950 383L1080 396L1080 990" fill="#0e2928"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M143 424V351A146 146 0 0 1 435 351V425" fill="#0e2928"/>
    <path d="M197 402Q182 301 263 226L294 206L379 238" fill="#4b704e"/>
    <path d="M235 401Q301 213 358 401" fill="#ffea9c"/>
    <circle cx="304" cy="309" r="38" fill="#ffea9c"/><g class="tick">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#0e2928" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 603L-369 559L-257 558L-146 558L-34 579L77 573L189 587L300 548L411 568L523 507L634 550L746 493L857 513L969 522L1080 532L1080 990" fill="#0e2928"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(-187+i*68)+" "+(565+i*-13)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#0e2928"/>
    <path d="M-4 2V20H4V0" fill="#0e2928"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(513+i*68)+" "+(552+i*9)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#0e2928"/>
    <path d="M-4 2V20H4V0" fill="#0e2928"/></g>{/each}{#each Array(55) as _, i (i)}<g transform={"translate("+((i*171)%1180-290)+" "+(500+i*5%115)+")"}><path d="M0 0l6 63" stroke="#4b704e" stroke-width="3"/><circle r={i%6+4} fill="#ffea9c"/></g>{/each}</g>
 </svg>
 </div>
 <footer>
 <span>Paper journeys　　 24</span>
 <h1>Verde</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </footer>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ffea9c l c h);background:#0e2928;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#0e2928}
 svg{display:block;width:100%;height:100%}
 footer{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#0e2928;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Bricolage Grotesque Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ffea9c;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){div{inset:0}footer{background:none}h1{font-size:min(11vw,18dvh)} div{inset:0 28% 0 0}footer{justify-self:end;text-align:end;align-self:center;padding:3vw;max-width:22vw;justify-items:end}h1{writing-mode:vertical-rl;font-size:12dvh}label{flex-direction:column}input{width:17vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.79s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
