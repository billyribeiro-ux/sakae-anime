<script lang="ts">
  import '@fontsource-variable/syne';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a radio mast in the clouds">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#191534"/><stop offset=".72" stop-color="#c4496a"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#191534"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><g class="sail"><circle cx="287" cy="267" r="128" fill="#fde2af"/>{#each Array(67) as _, i (i)}<circle cx={i*153%1200-300} cy={(i*i*91)%332} r={i%4*.75} fill="#fde2af"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 391L-398 423L-316 426L-234 509L-152 429L-69 455L13 479L95 439L177 486L259 455L341 394L423 366L505 372L587 281L669 331L752 341L834 262L916 271L998 251L1080 296L1080 990" fill="#532255"/><path d="M-480 990L-480 443L-350 464L-220 454L-90 514L40 469L170 427L300 469L430 478L560 401L690 414L820 445L950 407L1080 423L1080 990" fill="#140d2a"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M263 432L300 140L337 432L309 356L283 312H320L296 257L285 383" fill="#140d2a"/>
    <path d="M231 287H369V301H231" fill="#140d2a"/>
    <ellipse cx="299" cy="234" rx="45" ry="8" fill="#140d2a"/><g class="tick"><circle cx="300" cy="145" r="14" fill="#fde2af"/>
    <path fill="none" d="M300 235V150" stroke="#fde2af" stroke-width="6"/></g>{#each Array(5) as _, i (i)}<circle cx="300" cy="145" r={i*23+22} fill="none" stroke="#fde2af" opacity=".55"/>{/each}</g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 593L-376 565L-272 546L-168 598L-64 558L40 589L144 520L248 514L352 509L456 559L560 488L664 489L768 533L872 522L976 468L1080 527L1080 990" fill="#140d2a"/></g>
 </svg>
 </figure>
 <aside>
 <span>Paper journeys　　 10</span>
 <h1>Luz</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </aside>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fde2af l c h);background:#140d2a;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#140d2a}
 svg{display:block;width:100%;height:100%}
 aside{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#140d2a;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Syne Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fde2af;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 figure{inset:4vw 4vw 24dvh;border-radius:45vw 45vw 0 0}
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}aside{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} figure{inset:4vw 45% 4vw 6vw;border-radius:50% 50% 0 0}aside{align-self:center;justify-self:end}h1{font-size:8vw}label{flex-direction:column}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 4.32s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>
