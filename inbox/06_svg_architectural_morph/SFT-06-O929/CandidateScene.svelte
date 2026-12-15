<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　04</small><h1>Frostline</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="The cable car returns from the summit.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#433c69"/><stop offset=".65" stop-color="#d6b588"/><stop offset="1" stop-color="#211624"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#fbf1d2" opacity=".47"/>{/each}<circle cx="390" cy="223" r="91" fill="#fbf1d2"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V304L-801 304 -672 377 -542 305 -413 285 -283 203 -154 295 -25 349 105 364 234 212 364 220 493 239 623 389 752 264 881 236 1011 372 1140 266 1270 224 1399 329V1200Z" fill="#836959" opacity="0.76"/><path d="M-810 1200V272L-801 272 -672 288 -542 394 -413 316 -283 319 -154 394 -25 290 105 432 234 340 364 422 493 366 623 283 752 370 881 356 1011 275 1140 387 1270 382 1399 273V1200Z" fill="#563a3b" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path fill="none" d="M-426 484L1184 8" stroke="#211624" stroke-width="7"/><g class="sway" style="transform-origin:300px 300px"><path d="M224 309H362V431H224Z" fill="#211624"/>
    <path d="M231 324H279V378H231ZM293 324H350V378H293Z" fill="#fbf1d2"/>
    <path d="M284 326V266H304V324Z" fill="#211624"/>
    <path d="M235 389H348V414H235Z" fill="#836959"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-792 310L94 434L344 514L1274 315V990H-792Z" fill="#211624"/><g transform="translate(113 459) scale(0.98)"><path d="M-4 0V-152H4V0Z" fill="#211624"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#211624"/></g><g transform="translate(510 520) scale(1.3)"><path d="M-4 0V-152H4V0Z" fill="#211624"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#211624"/></g><g transform="translate(566 509) scale(2.2)"><path d="M-4 0V-152H4V0Z" fill="#211624"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#211624"/></g></g>
 </svg>
 <footer><p>The cable car returns from the summit.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #433c69 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,13.0vw,13rem)/.98 'Space Grotesk Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(6.89vw,17dvh)}section{writing-mode:vertical-rl;position:absolute;left:4vw;top:5dvh}footer{margin-top:70dvh;align-items:end;flex-direction:column;text-align:right}h1{font-size:11dvh}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
