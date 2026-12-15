<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <aside><small>Fairground views　/　05</small><h1>Dragonfly</h1></aside>
 <svg viewBox="0 0 600 600" role="img" aria-label="A biplane sweeps past the hilltop.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#124447"/><stop offset=".65" stop-color="#f6ca62"/><stop offset="1" stop-color="#0c2832"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#fff2ce" opacity=".47"/>{/each}<circle cx="316" cy="227" r="169" fill="#fff2ce"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V294L-801 294 -557 292 -312 331 -68 292 177 319 421 322 666 353 910 388 1155 292 1399 349V1200Z" fill="#86ae65" opacity="0.76"/><path d="M-810 1200V424L-801 424 -557 365 -312 418 -68 421 177 438 421 385 666 386 910 361 1155 376 1399 398V1200Z" fill="#0d584b" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="sway" style="transform-origin:300px 300px"><path d="M91 229L473 225L504 261L206 281L100 266Z" fill="#0c2832"/>
    <path d="M106 241L66 155H123L164 239Z" fill="#0c2832"/>
    <path d="M236 242L124 318H257L364 245Z" fill="#fff2ce"/>
    <path d="M225 222L136 151H277L365 223Z" fill="#86ae65"/>
    <path d="M475 156H483V308H475Z" fill="#0c2832"/>
    <circle cx="480" cy="240" r="19" fill="#fff2ce"/>
    <circle cx="358" cy="218" r="30" fill="#0c2832"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#0c2832"/></g>
 </svg>
 <div><p>A biplane sweeps past the hilltop.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #124447 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:400 clamp(3rem,13.0vw,13rem)/.98 'Instrument Serif',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(6.89vw,17dvh)}main{gap:1em;align-content:end}svg{margin-left:15vw}h1{font-size:11dvh}div{padding-top:.45rem;border-top:1px solid}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
