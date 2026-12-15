<script lang="ts">
  import '@fontsource-variable/newsreader';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a windmill in a tulip field">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#a8dcd6"/><stop offset=".72" stop-color="#ffe7a2"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#a8dcd6"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="343" cy="155" r="113" fill="#ff743c"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#ffe7a2" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 487L-376 478L-272 514L-168 451L-64 414L40 457L144 393L248 360L352 382L456 201L560 365L664 247L768 296L872 132L976 161L1080 154L1080 990" fill="#478974"/><path d="M-480 990L-480 476L-376 510L-272 520L-168 451L-64 485L40 508L144 480L248 442L352 432L456 456L560 444L664 417L768 423L872 397L976 374L1080 447L1080 990" fill="#123732"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M230 450L265 256L300 210L340 256L375 450" fill="#123732"/>
    <path d="M294 403v-51h19v51" fill="#ff743c"/><g class="spin">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 300 270)"}><path d="M280 142H302V274H280" fill="#123732"/>
    <path d="M298 131H308V270H298" fill="#ff743c"/></g>{/each}</g><circle cx="300" cy="270" r="17" fill="#ff743c"/></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 583L-338 588L-196 619L-55 580L87 596L229 582L371 519L513 509L655 472L796 479L938 506L1080 484L1080 990" fill="#123732"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(-187+i*68)+" "+(565+i*-13)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#123732"/>
    <path d="M-4 2V20H4V0" fill="#123732"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(513+i*68)+" "+(552+i*9)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#123732"/>
    <path d="M-4 2V20H4V0" fill="#123732"/></g>{/each}{#each Array(55) as _, i (i)}<g transform={"translate("+((i*171)%1180-290)+" "+(500+i*5%115)+")"}><path d="M0 0l6 63" stroke="#478974" stroke-width="3"/><circle r={i%6+4} fill="#ff743c"/></g>{/each}</g>
 </svg>
 </div>
 <section>
 <span>Paper journeys　　 06</span>
 <h1>Faro</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </section>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ff743c l c h);background:#123732;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#123732}
 svg{display:block;width:100%;height:100%}
 section{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#123732;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Newsreader Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ff743c;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){div{inset:0}section{background:none}h1{font-size:min(11vw,18dvh)} div{inset:0 28% 0 0}section{justify-self:end;text-align:end;align-self:center;padding:3vw;max-width:22vw;justify-items:end}h1{writing-mode:vertical-rl;font-size:12dvh}label{flex-direction:column}input{width:17vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.2s alternate infinite ease-in-out}
 
 .spin{transform-origin:300px 270px;animation:turn 8s linear infinite}
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
