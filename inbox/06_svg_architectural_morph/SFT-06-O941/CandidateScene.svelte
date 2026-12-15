<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　16</small><h1>Canyon</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A waterfall under a rope bridge.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#124447"/><stop offset=".65" stop-color="#f6ca62"/><stop offset="1" stop-color="#0c2832"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#fff2ce" opacity=".47"/>{/each}<circle cx="312" cy="181" r="93" fill="#fff2ce"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V215L-801 215 -672 332 -542 313 -413 283 -283 387 -154 389 -25 232 105 237 234 255 364 325 493 386 623 252 752 229 881 243 1011 245 1140 231 1270 257 1399 248V1200Z" fill="#86ae65" opacity="0.76"/><path d="M-810 1200V280L-801 280 -672 269 -542 441 -413 306 -283 296 -154 321 -25 383 105 337 234 274 364 271 493 363 623 316 752 431 881 426 1011 416 1140 371 1270 316 1399 417V1200Z" fill="#0d584b" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M170 238H404L428 522H127Z" fill="#f6ca62"/>
    <path d="M-540 86L189 151L173 499L-454 500Z" fill="#0c2832"/>
    <path d="M411 208L1110 73L1010 488L436 518Z" fill="#0c2832"/>
    <path fill="none" d="M109 157Q286 290 504 159" stroke="#0c2832" stroke-width="7"/><g class="sway" style="transform-origin:300px 300px"><path d="M238 318Q287 274 327 320Z" fill="#0c2832"/>
    <circle cx="283" cy="277" r="22" fill="#0c2832"/>
    <path d="M264 262H299V269H264Z" fill="#fff2ce"/></g>{#each Array(15) as _, i (i)}<rect width="5" x={195+i*13} y={334+i%4*23} height="101" fill="#fff2ce"/>{/each}</g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#0c2832"/></g>
 </svg>
 <footer><p>A waterfall under a rope bridge.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #124447 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,19.5vw,13rem)/.98 'Rethink Sans Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(10.33vw,17dvh)}section{writing-mode:vertical-rl;position:absolute;left:4vw;top:5dvh}footer{margin-top:70dvh;align-items:end;flex-direction:column;text-align:right}h1{font-size:11dvh}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
