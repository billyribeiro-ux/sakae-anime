<script lang="ts">
  import '@fontsource-variable/syne';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a mountain switchback">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#c29e97"/><stop offset=".72" stop-color="#f1a166"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#c29e97"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="416" cy="185" r="129" fill="#f8dfa7"/>{#each Array(67) as _, i (i)}<circle cx={i*153%1200-300} cy={(i*i*91)%332} r={i%4*.75} fill="#f8dfa7"/>{/each}</g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 409L-398 445L-316 443L-234 450L-152 372L-69 481L13 437L95 422L177 331L259 400L341 398L423 346L505 288L587 318L669 223L752 344L834 237L916 259L998 308L1080 238L1080 990" fill="#9d5934"/><path d="M-480 990L-480 498L-376 467L-272 467L-168 501L-64 482L40 473L144 469L248 469L352 442L456 469L560 426L664 452L768 447L872 389L976 448L1080 409L1080 990" fill="#281f20"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M300 342C-263 485 949 392 203 610H34C881 385 -441 477 300 342" fill="#f8dfa7"/><g class="sail"><path d="M258 405h86v26h-86" fill="#281f20"/>
    <path d="M287 397h43v8h-43" fill="#281f20"/>
    <circle cx="278" cy="430" r="9" fill="#f8dfa7"/>
    <circle cx="317" cy="430" r="9" fill="#f8dfa7"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 589L-376 593L-272 572L-168 558L-64 560L40 536L144 588L248 554L352 557L456 485L560 544L664 516L768 473L872 502L976 466L1080 526L1080 990" fill="#281f20"/><path d="M-500 493Q295 600 1100 472V899H-500" fill="#9d5934"/></g>
 </svg>
 </section>
 <footer>
 <span>Paper journeys　　 20</span>
 <h1>Loma</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </footer>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #f8dfa7 l c h);background:#281f20;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#281f20}
 svg{display:block;width:100%;height:100%}
 footer{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#281f20;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Syne Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#f8dfa7;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 footer{text-align:center}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}footer{background:none}h1{font-size:min(11vw,18dvh)} section{inset:0 0 0 36%}footer{align-self:center;width:36%;box-sizing:border-box;padding:4vw}label{flex-direction:column;align-items:start}h1{font-size:8vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 4.32s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
