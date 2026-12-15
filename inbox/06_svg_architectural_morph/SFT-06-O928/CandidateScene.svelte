<script lang="ts">
  import '@fontsource-variable/newsreader';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　03</small><h1>Passage</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="The night train crosses the lagoon.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#08152c"/><stop offset=".65" stop-color="#47a7b3"/><stop offset="1" stop-color="#071932"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#f6efc9"/>{/each}<circle cx="349" cy="207" r="83" fill="#f6efc9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 327H1470V1000H-810Z" fill="#153955"/>{#each Array(71) as _, i (i)}<rect x={157*i%1503-458} y={i*i*79%199+328} width={i%9*7+6} height="2" fill="#47a7b3" opacity=".73"/>{/each}{#each Array(19) as _, i (i)}<rect x={349-32+i*37%50} y={327+i*6} width={33+i%4*10} height="2" fill="#f6efc9"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="sway" style="transform-origin:300px 300px"><path d="M83 287H451V340H83Z" fill="#071932"/>
    <path d="M96 301H124V325H96ZM147 301H175V325H147ZM198 301H226V325H198ZM254 301H284V325H254ZM313 301H342V325H313ZM367 301H397V325H367Z" fill="#f6efc9"/>
    <path d="M431 290L497 319V340H430Z" fill="#1d798b"/></g><path d="M-709 339H1350V369H-709Z" fill="#071932"/>{#each Array(17) as _, i (i)}<rect x={i*112-574} y="362" width="21" height="160" fill="#071932"/>{/each}</g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#071932"/></g>
 </svg>
 <div><p>The night train crosses the lagoon.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #08152c l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:570 clamp(3rem,16.71vw,13rem)/.98 'Newsreader Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(8.86vw,17dvh)}header{text-align:center}h1{font-style:italic;font-size:11dvh}div{justify-content:center;gap:2rem}p{max-width:none}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
