<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　19</small><h1>Fairway</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="Pennants above a line of cypress trees.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#124447"/><stop offset=".65" stop-color="#f6ca62"/><stop offset="1" stop-color="#0c2832"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#fff2ce" opacity=".47"/>{/each}<circle cx="162" cy="258" r="71" fill="#fff2ce"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V370L-801 370 -557 300 -312 297 -68 342 177 362 421 293 666 333 910 369 1155 356 1399 334V1200Z" fill="#86ae65" opacity="0.76"/><path d="M-810 1200V451L-801 451 -557 438 -312 432 -68 387 177 372 421 373 666 367 910 411 1155 388 1399 426V1200Z" fill="#0d584b" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g transform="translate(-74 491) scale(1.0)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(16 491) scale(1.8571428571428572)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(106 491) scale(1.7142857142857144)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(196 491) scale(1.5714285714285714)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(286 491) scale(1.4285714285714286)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(376 491) scale(1.2857142857142856)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(466 491) scale(1.1428571428571428)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(556 491) scale(1.0)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(646 491) scale(1.8571428571428572)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(736 491) scale(1.7142857142857144)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(826 491) scale(1.5714285714285714)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><path fill="none" d="M-31 62Q283 355 657 63" stroke="#0c2832" stroke-width="4"/><g class="arm" style="transform-origin:23px 111px"><path d="M23 111l55 34l-38 75Z" fill="#0c2832"/></g><g class="arm" style="transform-origin:90px 153px"><path d="M90 153l55 24l-38 75Z" fill="#86ae65"/></g><g class="arm" style="transform-origin:162px 184px"><path d="M162 184l55 13l-38 75Z" fill="#fff2ce"/></g><g class="arm" style="transform-origin:237px 199px"><path d="M237 199l55 7l-38 75Z" fill="#0c2832"/></g><g class="arm" style="transform-origin:309px 208px"><path d="M309 208l55 -3l-38 75Z" fill="#86ae65"/></g><g class="arm" style="transform-origin:383px 203px"><path d="M383 203l55 -9l-38 75Z" fill="#fff2ce"/></g><g class="arm" style="transform-origin:454px 190px"><path d="M454 190l55 -19l-38 75Z" fill="#0c2832"/></g><g class="arm" style="transform-origin:532px 155px"><path d="M532 155l55 -22l-38 75Z" fill="#86ae65"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#0c2832"/></g>
 </svg>
 <div><p>Pennants above a line of cypress trees.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #124447 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,16.71vw,13rem)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(8.86vw,17dvh)}svg{margin-left:16vw}}
 @media(prefers-reduced-motion:no-preference){
 .arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
