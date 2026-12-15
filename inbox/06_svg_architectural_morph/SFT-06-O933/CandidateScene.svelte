<script lang="ts">
  import '@fontsource-variable/fraunces';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <aside><small>Fairground views　/　08</small><h1>Windward</h1></aside>
 <svg viewBox="0 0 600 600" role="img" aria-label="Two mills watch over the orchard.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#124447"/><stop offset=".65" stop-color="#f6ca62"/><stop offset="1" stop-color="#0c2832"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#fff2ce" opacity=".47"/>{/each}<circle cx="255" cy="229" r="161" fill="#fff2ce"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V313L-801 313 -557 296 -312 380 -68 359 177 369 421 367 666 342 910 370 1155 299 1399 318V1200Z" fill="#86ae65" opacity="0.76"/><path d="M-810 1200V451L-801 451 -557 393 -312 371 -68 401 177 444 421 377 666 432 910 437 1155 433 1399 402V1200Z" fill="#0d584b" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M199 450L233 217H316L356 450Z" fill="#0c2832"/>
    <path d="M257 453V388H291V453Z" fill="#fff2ce"/>
    <path d="M374 455L398 321H433L456 456Z" fill="#0c2832"/><g class="spin" style="transform-origin:274px 216px">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 274 216)"}><path d="M274 216V81H319L285 216Z" fill="#fff2ce"/></g>{/each}</g><g class="spin" style="transform-origin:417px 319px">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 417 319)"}><path d="M417 319V211H447L422 319Z" fill="#0c2832"/></g>{/each}</g><circle cx="274" cy="216" r="21" fill="#86ae65"/>
    <circle cx="417" cy="319" r="12" fill="#fff2ce"/></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#0c2832"/></g>
 </svg>
 <footer><p>Two mills watch over the orchard.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #124447 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:570 clamp(3rem,14.62vw,13rem)/.98 'Fraunces Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(7.75vw,17dvh)}aside{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between}h1{font-size:10dvh}}
 @media(prefers-reduced-motion:no-preference){
 .spin{animation:roll 9s linear infinite}@keyframes roll{to{rotate:360deg}}

 }
</style>
