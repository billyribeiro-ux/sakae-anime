<script lang="ts">
  import '@fontsource-variable/archivo';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　07</small><h1>Kites</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="Paper birds race along the dunes.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#8b3762"/><stop offset=".65" stop-color="#f5ae72"/><stop offset="1" stop-color="#35152b"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}><g transform="translate(315 269)" fill="#fff1b9" opacity=".14">{#each Array(22) as _, i (i)}<path transform={"rotate("+i*16.36364+")"} d="M0 0L-122 -1150H74Z"/>{/each}</g><circle cx="315" cy="269" r="131" fill="#fff1b9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-755 603Q-245 111 304 314T1420 336V1000H-755Z" fill="#ca6147"/>
    <path d="M-704 478Q-354 590 241 391Q690 246 1408 440V1105H-704Z" fill="#81424c"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="sway" style="transform-origin:300px 300px"><path d="M146 239L259 92L366 168L309 299Z" fill="#ca6147"/>
    <path d="M146 239L309 299L254 191Z" fill="#35152b"/>
    <path d="M254 191L366 168L259 92Z" fill="#fff1b9"/>
    <path fill="none" d="M309 299Q324 363 179 360T-49 420" stroke="#35152b" stroke-width="3"/></g><g class="arm" style="transform-origin:270px 370px"><path d="M360 256L423 180L494 232L431 303Z" fill="#35152b"/>
    <path d="M423 180L494 232L431 242Z" fill="#fff1b9"/>
    <path fill="none" d="M431 303Q385 396 253 375" stroke="#35152b" stroke-width="2"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#35152b"/></g>
 </svg>
 <div><p>Paper birds race along the dunes.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #8b3762 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,21vw,13rem)/.98 'Archivo Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(12vw,17dvh)}svg{margin-left:16vw}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}
.arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
