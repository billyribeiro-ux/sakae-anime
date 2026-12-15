<script lang="ts">
  import '@fontsource-variable/archivo';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a river ferry at night">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#2d2354"/><stop offset=".72" stop-color="#ff897c"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#2d2354"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><g class="sail"><circle cx="199" cy="218" r="113" fill="#fffdba"/>{#each Array(67) as _, i (i)}<circle cx={i*153%1200-300} cy={(i*i*91)%332} r={i%4*.75} fill="#fffdba"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 419L-369 479L-257 443L-146 430L-34 379L77 465L189 367L300 419L411 412L523 293L634 263L746 331L857 278L969 344L1080 368L1080 990" fill="#573763"/><path d="M-500 402H1160V980H-500" fill="#573763"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#fffdba" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><g class="sail"><path d="M116 387H511L441 452H179" fill="#151428"/>
    <path d="M177 372V304H384V387" fill="#151428"/>
    <path d="M243 274V229H269V282" fill="#151428"/>
    <path d="M175 304L268 263H350L439 304" fill="#151428"/>
    <circle cx="290" cy="229" r="12" fill="#fffdba"/>{#each Array(8) as _, i (i)}<g transform={"translate("+(256+i*16)+" "+(331+i*0)+")"}><path d="M0 0h9v15h-9" fill="#fffdba"/></g>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 617L-376 605L-272 546L-168 609L-64 551L40 578L144 536L248 554L352 499L456 485L560 501L664 526L768 541L872 489L976 506L1080 549L1080 990" fill="#151428"/></g>
 </svg>
 </figure>
 <header>
 <span>Paper journeys　　 25</span>
 <h1>Kasai</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fffdba l c h);background:#151428;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#151428}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#151428;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Archivo Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fffdba;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}header{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} header{grid-template-columns:1fr auto;align-items:end}span{grid-column:1/-1}label{padding:.5em 1.4em;background:#151428}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 4.32s alternate infinite ease-in-out}
 
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
