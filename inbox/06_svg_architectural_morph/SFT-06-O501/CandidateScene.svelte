<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a lighthouse above the rocks">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#873838"/><stop offset=".72" stop-color="#e96e43"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#873838"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="220" cy="145" r="152" fill="#ffdf8a"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#e96e43" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 426L-324 429L-168 423L-12 387L144 354L300 322L456 379L612 257L768 244L924 261L1080 306L1080 990" fill="#371833"/><path d="M-500 402H1160V980H-500" fill="#371833"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#ffdf8a" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><path d="M241 466L269 223H318L347 466" fill="#150f2b"/>
    <path d="M270 223H300L306 466H249" fill="#ffdf8a"/>
    <path d="M248 203L291 160L342 203H323V237H264V203" fill="#150f2b"/><g class="tick"><circle cx="293" cy="217" r="18" fill="#ffdf8a"/>
    <path d="M291 212L-64 123V210L291 222" fill="#ffdf8a"/></g><path d="M243 235H339V251H243" fill="#150f2b"/>
    <path d="M281 371h16v48h-16" fill="#150f2b"/>
    <path d="M239 297H338V325H239" fill="#150f2b"/></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 565L-338 607L-196 620L-55 540L87 596L229 534L371 563L513 532L655 496L796 520L938 539L1080 507L1080 990" fill="#150f2b"/></g>
 </svg>
 </figure>
 <header>
 <span>Paper journeys　　 01</span>
 <h1>Akari</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ffdf8a l c h);background:#150f2b;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#150f2b}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#150f2b;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:400 clamp(3rem,16vw,10rem)/1 'Instrument Serif',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ffdf8a;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}header{background:none}h1{font-size:min(11vw,18dvh)} header{grid-template-columns:1fr auto;align-items:end}span{grid-column:1/-1}label{padding:.5em 1.4em;background:#150f2b}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.2s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
