<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a polar research ship">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#1c4e76"/><stop offset=".72" stop-color="#90cecd"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#1c4e76"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="251" cy="155" r="88" fill="#fdac60"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#90cecd" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 470L-324 446L-168 536L-12 438L144 358L300 407L456 286L612 250L768 194L924 260L1080 375L1080 990" fill="#387299"/><path d="M-500 402H1160V980H-500" fill="#387299"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#fdac60" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><g class="tick"><path d="M143 361H473L406 435H203" fill="#0b2239"/>
    <path d="M230 324H399V399H230" fill="#0b2239"/>
    <path d="M284 253H324V354H284" fill="#0b2239"/>
    <path d="M303 213V318H311V213" fill="#fdac60"/>
    <path d="M242 316H357V342H242" fill="#fdac60"/>
    <path d="M260 353H394V366H260" fill="#90cecd"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 557L-338 558L-196 546L-55 597L87 585L229 575L371 496L513 522L655 543L796 545L938 484L1080 499L1080 990" fill="#0b2239"/></g>
 </svg>
 </div>
 <header>
 <span>Paper journeys　　 21</span>
 <h1>Glace</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fdac60 l c h);background:#0b2239;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#0b2239}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#0b2239;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:400 clamp(3rem,16vw,10rem)/1 'Instrument Serif',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fdac60;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 div{inset:3vw 3vw 20dvh}header{gap:.5em}
 @media(min-width:800px) and (orientation:landscape){div{inset:0}header{background:none}h1{font-size:min(11vw,18dvh)} header{align-self:start;justify-self:end;text-align:right;background:#0b2239;padding:2.4vw}h1{font-size:6.4vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.2s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
