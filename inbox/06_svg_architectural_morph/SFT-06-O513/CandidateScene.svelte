<script lang="ts">
  import '@fontsource-variable/fraunces';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a telescope on a volcano">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#281630"/><stop offset=".72" stop-color="#e35642"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#281630"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><g class="sail"><circle cx="233" cy="251" r="129" fill="#f7cb5a"/>{#each Array(67) as _, i (i)}<circle cx={i*153%1200-300} cy={(i*i*91)%332} r={i%4*.75} fill="#f7cb5a"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 432L-350 489L-220 492L-90 458L40 401L170 438L300 384L430 373L560 308L690 292L820 250L950 365L1080 366L1080 990" fill="#623555"/><path d="M-480 990L-480 519L-376 460L-272 520L-168 493L-64 511L40 473L144 479L248 447L352 471L456 408L560 391L664 454L768 400L872 402L976 426L1080 451L1080 990" fill="#170e24"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M193 445V330A106 106 0 0 1 405 330V448" fill="#170e24"/>
    <path d="M244 213L401 117L451 170L324 254" fill="#f7cb5a"/>
    <path d="M164 326H434V351H164" fill="#170e24"/>{#each Array(4) as _, i (i)}<g transform={"translate("+(256+i*16)+" "+(331+i*0)+")"}><path d="M0 0h9v15h-9" fill="#f7cb5a"/></g>{/each}<g class="tick"><circle cx="465" cy="89" r="10" fill="#f7cb5a"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 540L-360 590L-240 544L-120 586L0 566L120 521L240 537L360 497L480 503L600 489L720 513L840 494L960 468L1080 498L1080 990" fill="#170e24"/></g>
 </svg>
 </figure>
 <header>
 <span>Paper journeys　　 13</span>
 <h1>Dorsa</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #f7cb5a l c h);background:#170e24;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#170e24}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#170e24;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Fraunces Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#f7cb5a;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}header{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} header{grid-template-columns:1fr auto;align-items:end}span{grid-column:1/-1}label{padding:.5em 1.4em;background:#170e24}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.2600000000000002s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
