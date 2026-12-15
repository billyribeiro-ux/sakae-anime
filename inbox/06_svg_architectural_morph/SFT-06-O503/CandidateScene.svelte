<script lang="ts">
  import '@fontsource-variable/fraunces';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a vineyard at sundown">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#c65c4b"/><stop offset=".72" stop-color="#f3b344"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#c65c4b"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="372" cy="272" r="127" fill="#fcf4d4"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#f3b344" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 381L-350 411L-220 465L-90 415L40 411L170 316L300 334L430 274L560 363L690 201L820 217L950 236L1080 343L1080 990" fill="#954753"/><path d="M-480 990L-480 481L-350 531L-220 499L-90 521L40 487L170 508L300 449L430 437L560 388L690 413L820 403L950 448L1080 396L1080 990" fill="#301e3c"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M142 407V309H173L211 243L287 309H380V413" fill="#301e3c"/>
    <path d="M380 413H405V308L353 253L271 252L322 310H380" fill="#fcf4d4"/>{#each Array(7) as _, i (i)}<g transform={"translate("+(256+i*16)+" "+(331+i*0)+")"}><path d="M0 0h9v15h-9" fill="#fcf4d4"/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(118+i*32)+" "+(322+i*-11)+")"}><ellipse cx="0" cy="0" rx="13" ry="105" fill="#301e3c"/></g>{/each}<g class="tick">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#301e3c" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 550L-360 607L-240 551L-120 615L0 544L120 555L240 548L360 508L480 562L600 509L720 469L840 507L960 514L1080 484L1080 990" fill="#301e3c"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(-187+i*68)+" "+(565+i*-13)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#301e3c"/>
    <path d="M-4 2V20H4V0" fill="#301e3c"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(513+i*68)+" "+(552+i*9)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#301e3c"/>
    <path d="M-4 2V20H4V0" fill="#301e3c"/></g>{/each}{#each Array(55) as _, i (i)}<g transform={"translate("+((i*171)%1180-290)+" "+(500+i*5%115)+")"}><path d="M0 0l6 63" stroke="#954753" stroke-width="3"/><circle r={i%6+4} fill="#fcf4d4"/></g>{/each}</g>
 </svg>
 </div>
 <article>
 <span>Paper journeys　　 03</span>
 <h1>Monte</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </article>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fcf4d4 l c h);background:#301e3c;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#301e3c}
 svg{display:block;width:100%;height:100%}
 article{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#301e3c;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Fraunces Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fcf4d4;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 div{inset:3vw 3vw 20dvh}article{gap:.5em}
 @media(min-width:800px) and (orientation:landscape){div{inset:0}article{background:none}h1{font-size:min(11vw,18dvh)} article{align-self:start;justify-self:end;text-align:right;background:#301e3c;padding:2.4vw}h1{font-size:6.4vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.2600000000000002s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
