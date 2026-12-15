<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　15</small><h1>Stillwater</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="Lanterns drift across a shrine pool.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#67214f"/><stop offset=".65" stop-color="#fc7549"/><stop offset="1" stop-color="#24162c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#ffe293"/>{/each}<circle cx="314" cy="292" r="153" fill="#ffe293"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 327H1470V1000H-810Z" fill="#572244"/>{#each Array(71) as _, i (i)}<rect x={157*i%1503-458} y={i*i*79%199+328} width={i%9*7+6} height="2" fill="#fc7549" opacity=".73"/>{/each}{#each Array(19) as _, i (i)}<rect x={314-32+i*37%50} y={327+i*6} width={33+i%4*10} height="2" fill="#ffe293"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M135 188H175L184 490H124ZM412 188H454L461 482H399ZM71 174Q290 213 532 174L516 219H95ZM88 261H501V279H88ZM288 202H310V274H288Z" fill="#24162c"/><g class="sway" style="transform-origin:300px 300px">{#each Array(15) as _, i (i)}<g transform={"translate("+(i*163%812-70)+" "+(349+i*i*23%103)+")"}><rect x="-14" y="-31" width="28" height="30" rx="6" fill="#fc7549"/><circle cy="-15" r="8" fill="#ffe293"/><path d="M-31 0H31L19 9H-18Z" fill="#24162c"/></g>{/each}</g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#24162c"/></g>
 </svg>
 <div><p>Lanterns drift across a shrine pool.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #67214f l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:400 clamp(3rem,11.7vw,13rem)/.98 'Instrument Serif',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(6.2vw,17dvh)}header{text-align:center}h1{font-style:italic;font-size:11dvh}div{justify-content:center;gap:2rem}p{max-width:none}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
