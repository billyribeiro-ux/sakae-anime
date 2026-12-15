<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　01</small><h1>Carnival</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="The big top opens at sunset.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#67214f"/><stop offset=".65" stop-color="#fc7549"/><stop offset="1" stop-color="#24162c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}><g transform="translate(435 220)" fill="#ffe293" opacity=".14">{#each Array(22) as _, i (i)}<path transform={"rotate("+i*16.36364+")"} d="M0 0L-122 -1150H74Z"/>{/each}</g><circle cx="435" cy="220" r="121" fill="#ffe293"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V374L-801 374 -557 309 -312 375 -68 339 177 295 421 385 666 309 910 332 1155 320 1399 315V1200Z" fill="#b63e51" opacity="0.76"/><path d="M-810 1200V415L-801 415 -557 444 -312 413 -68 372 177 395 421 445 666 399 910 376 1155 357 1399 397V1200Z" fill="#572244" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g transform="translate(278 465) scale(1.44)"><path d="M-112 0V-116H112V0Z" fill="#ffe293"/>
    <path d="M-110 -115L0 -239L110 -115Z" fill="#b63e51"/>
    <path d="M-77 -115L0 -239L71 -115Z" fill="#ffe293"/>
    <path d="M-27 -115L0 -239L31 -115Z" fill="#b63e51"/>
    <path d="M-81 -115V0H-48V-115ZM43 -115V0H77V-115Z" fill="#b63e51"/>
    <path d="M-22 0V-55A22 22 0 0 1 22 -55V0Z" fill="#24162c"/>
    <path d="M-2 -231V-285H2V-231Z" fill="#24162c"/><g class="arm" style="transform-origin:0px -284px"><path d="M0 -284l67 15l-67 21Z" fill="#b63e51"/></g></g><g transform="translate(511 471) scale(0.73)"><path d="M-112 0V-116H112V0Z" fill="#ffe293"/>
    <path d="M-110 -115L0 -239L110 -115Z" fill="#b63e51"/>
    <path d="M-77 -115L0 -239L71 -115Z" fill="#ffe293"/>
    <path d="M-27 -115L0 -239L31 -115Z" fill="#b63e51"/>
    <path d="M-81 -115V0H-48V-115ZM43 -115V0H77V-115Z" fill="#b63e51"/>
    <path d="M-22 0V-55A22 22 0 0 1 22 -55V0Z" fill="#24162c"/>
    <path d="M-2 -231V-285H2V-231Z" fill="#24162c"/><g class="arm" style="transform-origin:0px -284px"><path d="M0 -284l67 15l-67 21Z" fill="#b63e51"/></g></g><g transform="translate(46 475) scale(0.66)"><path d="M-112 0V-116H112V0Z" fill="#ffe293"/>
    <path d="M-110 -115L0 -239L110 -115Z" fill="#b63e51"/>
    <path d="M-77 -115L0 -239L71 -115Z" fill="#ffe293"/>
    <path d="M-27 -115L0 -239L31 -115Z" fill="#b63e51"/>
    <path d="M-81 -115V0H-48V-115ZM43 -115V0H77V-115Z" fill="#b63e51"/>
    <path d="M-22 0V-55A22 22 0 0 1 22 -55V0Z" fill="#24162c"/>
    <path d="M-2 -231V-285H2V-231Z" fill="#24162c"/><g class="arm" style="transform-origin:0px -284px"><path d="M0 -284l67 15l-67 21Z" fill="#b63e51"/></g></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#24162c"/></g>
 </svg>
 <div><p>The big top opens at sunset.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #67214f l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,14.62vw,13rem)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(7.75vw,17dvh)}svg{margin-left:16vw}}
 @media(prefers-reduced-motion:no-preference){
 .arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
