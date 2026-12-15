<script lang="ts">
  import '@fontsource-variable/fraunces';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a cabin beneath fir trees">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#8e9b64"/><stop offset=".72" stop-color="#eac77a"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#8e9b64"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="417" cy="207" r="104" fill="#fff5be"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#eac77a" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 515L-393 424L-307 545L-220 489L-133 446L-47 373L40 474L127 400L213 355L300 450L387 397L473 256L560 257L647 292L733 220L820 280L907 274L993 256L1080 260L1080 990" fill="#517344"/><path d="M-480 990L-480 451L-338 493L-196 528L-55 521L87 486L229 497L371 410L513 392L655 449L796 409L938 450L1080 431L1080 990" fill="#142e26"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M208 444V326L294 232L392 326V444" fill="#142e26"/>
    <path d="M166 353L295 192L445 353H411L294 239L194 353" fill="#fff5be"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(256+i*16)+" "+(331+i*0)+")"}><path d="M0 0h9v15h-9" fill="#fff5be"/></g>{/each}<g transform="translate(163 435) scale(1.6)"><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#142e26"/>
    <path d="M-4 2V20H4V0" fill="#142e26"/></g><g class="tick">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#142e26" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 536L-369 571L-257 586L-146 575L-34 590L77 539L189 539L300 558L411 523L523 552L634 527L746 480L857 497L969 544L1080 498L1080 990" fill="#142e26"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(-187+i*68)+" "+(565+i*-13)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#142e26"/>
    <path d="M-4 2V20H4V0" fill="#142e26"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(513+i*68)+" "+(552+i*9)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#142e26"/>
    <path d="M-4 2V20H4V0" fill="#142e26"/></g>{/each}{#each Array(55) as _, i (i)}<g transform={"translate("+((i*171)%1180-290)+" "+(500+i*5%115)+")"}><path d="M0 0l6 63" stroke="#517344" stroke-width="3"/><circle r={i%6+4} fill="#fff5be"/></g>{/each}</g>
 </svg>
 </div>
 <header>
 <span>Paper journeys　　 09</span>
 <h1>Sorrel</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fff5be l c h);background:#142e26;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#142e26}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#142e26;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Fraunces Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fff5be;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 div{inset:3vw 3vw 20dvh}header{gap:.5em}
 @media(min-width:800px) and (orientation:landscape){div{inset:0}header{background:none}h1{font-size:min(11vw,18dvh)} header{align-self:start;justify-self:end;text-align:right;background:#142e26;padding:2.4vw}h1{font-size:6.4vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.79s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
