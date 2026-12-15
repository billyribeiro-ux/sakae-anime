<script lang="ts">
  import '@fontsource-variable/newsreader';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a caravan before a pyramid">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#f98140"/><stop offset=".72" stop-color="#fed17c"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#f98140"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="184" cy="233" r="133" fill="#ffe6ac"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#fed17c" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 504L-376 367L-272 425L-168 496L-64 435L40 455L144 382L248 391L352 413L456 319L560 204L664 369L768 213L872 302L976 331L1080 288L1080 990" fill="#9f4330"/><path d="M-480 990L-480 491L-338 501L-196 464L-55 527L87 506L229 478L371 468L513 416L655 454L796 445L938 385L1080 448L1080 990" fill="#281a27"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M110 452L330 152L523 452" fill="#281a27"/>
    <path d="M329 152L402 452H524" fill="#9f4330"/><g class="sail">{#each Array(5) as _, i (i)}<g transform={"translate("+(164+i*56)+" "+(466+i*-5)+")"}><ellipse cx="0" cy="0" rx="18" ry="11" fill="#281a27"/>
    <path d="M-16 18v-19h7v19" fill="#281a27"/>
    <path d="M9 18v-27l14 -11l8 6l-14 10v22" fill="#281a27"/></g>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 554L-338 560L-196 591L-55 608L87 544L229 584L371 548L513 544L655 490L796 538L938 519L1080 518L1080 990" fill="#281a27"/><path d="M-500 493Q295 600 1100 472V899H-500" fill="#9f4330"/></g>
 </svg>
 </figure>
 <footer>
 <span>Paper journeys　　 16</span>
 <h1>Dune</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </footer>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ffe6ac l c h);background:#281a27;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#281a27}
 svg{display:block;width:100%;height:100%}
 footer{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#281a27;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Newsreader Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ffe6ac;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 figure{inset:4vw 4vw 24dvh;border-radius:45vw 45vw 0 0}
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}footer{background:none}h1{font-size:min(11vw,18dvh)} figure{inset:4vw 45% 4vw 6vw;border-radius:50% 50% 0 0}footer{align-self:center;justify-self:end}h1{font-size:8vw}label{flex-direction:column}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.2s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
