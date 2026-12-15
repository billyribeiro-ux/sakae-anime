<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　09</small><h1>Glide</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="A pod of whales rises beyond the jetty.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#08152c"/><stop offset=".65" stop-color="#47a7b3"/><stop offset="1" stop-color="#071932"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#f6efc9" opacity=".47"/>{/each}<circle cx="225" cy="205" r="90" fill="#f6efc9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 327H1470V1000H-810Z" fill="#153955"/>{#each Array(71) as _, i (i)}<rect x={157*i%1503-458} y={i*i*79%199+328} width={i%9*7+6} height="2" fill="#47a7b3" opacity=".73"/>{/each}{#each Array(19) as _, i (i)}<rect x={225-32+i*37%50} y={327+i*6} width={33+i%4*10} height="2" fill="#f6efc9"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="arm" style="transform-origin:273px 323px"><path d="M61 326Q75 248 253 267Q391 298 458 214L446 142L508 183L565 149L538 227Q435 387 100 353Z" fill="#071932"/>
    <circle cx="132" cy="307" r="7" fill="#f6efc9"/>
    <path d="M65 327Q91 387 257 346Z" fill="#f6efc9"/></g><g class="sway" style="transform-origin:300px 300px"><path d="M170 263Q152 129 82 184Q113 128 166 198Q178 103 236 166Q171 145 184 263Z" fill="#f6efc9"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#071932"/></g>
 </svg>
 <div><p>A pod of whales rises beyond the jetty.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #08152c l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,21vw,13rem)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(12vw,17dvh)}header{text-align:center}h1{font-style:italic;font-size:11dvh}div{justify-content:center;gap:2rem}p{max-width:none}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}
.arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
