<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　24</small><h1>Calliope</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="Steam rising from the pipe organ.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#67214f"/><stop offset=".65" stop-color="#fc7549"/><stop offset="1" stop-color="#24162c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}><g transform="translate(274 290)" fill="#ffe293" opacity=".14">{#each Array(22) as _, i (i)}<path transform={"rotate("+i*16.36364+")"} d="M0 0L-122 -1150H74Z"/>{/each}</g><circle cx="274" cy="290" r="209" fill="#ffe293"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V309L-801 309 -557 291 -312 389 -68 348 177 359 421 343 666 298 910 387 1155 372 1399 375V1200Z" fill="#b63e51" opacity="0.76"/><path d="M-810 1200V451L-801 451 -557 359 -312 378 -68 420 177 411 421 439 666 420 910 402 1155 417 1399 400V1200Z" fill="#572244" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 {#each Array(11) as _, i (i)}<g transform={"translate("+(82+i*42)+" "+(92+Math.abs(i-5)*44)+")"}><rect width="35" height="378" fill="#24162c"/><rect x="4" y="39" width="28" height="38" fill="#ffe293"/><path d="M0 10H35" stroke="#fc7549" stroke-width="6"/></g>{/each}<g class="sway" style="transform-origin:300px 300px"><circle cx="278" cy="74" r="17" fill="#ffe293"/>
    <circle cx="249" cy="45" r="24" fill="#ffe293"/>
    <circle cx="212" cy="44" r="34" fill="#ffe293"/></g><path d="M71 374H551V490H71Z" fill="#b63e51"/>
    <path d="M91 389H532V433H91Z" fill="#24162c"/>{#each Array(19) as _, i (i)}<path d={"M"+(102+i*23)+" 411v30"} stroke="#ffe293" stroke-width="17"/>{/each}</g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#24162c"/></g>
 </svg>
 <footer><p>Steam rising from the pipe organ.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #67214f l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,14.62vw,13rem)/.98 'Space Grotesk Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(7.75vw,17dvh)}header{text-align:right}svg{margin-left:-12vw}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
