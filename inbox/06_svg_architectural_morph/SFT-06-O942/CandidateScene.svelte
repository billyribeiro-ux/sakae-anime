<script lang="ts">
  import '@fontsource-variable/archivo';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <aside><small>Fairground views　/　17</small><h1>Radioland</h1></aside>
 <svg viewBox="0 0 600 600" role="img" aria-label="A relay station above the hills.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#08152c"/><stop offset=".65" stop-color="#47a7b3"/><stop offset="1" stop-color="#071932"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#f6efc9"/>{/each}<circle cx="417" cy="220" r="124" fill="#f6efc9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V373L-801 373 -557 355 -312 387 -68 332 177 350 421 352 666 387 910 301 1155 386 1399 353V1200Z" fill="#1d798b" opacity="0.76"/><path d="M-810 1200V437L-801 437 -557 413 -312 449 -68 407 177 381 421 428 666 401 910 455 1155 425 1399 397V1200Z" fill="#153955" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M223 459L318 121L418 459H392L318 186L249 459Z" fill="#071932"/>
    <path fill="none" d="M231 432L381 372L267 308L348 248H289L366 313L258 378L384 428" stroke="#071932" stroke-width="8"/>
    <path d="M309 125V61H321V125Z" fill="#071932"/>
    <circle cx="315" cy="62" r="12" fill="#47a7b3"/>
    <path d="M166 391H336V473H166Z" fill="#071932"/>
    <path d="M181 407H255V424H181Z" fill="#f6efc9"/><g class="spin" style="transform-origin:315px 65px"><path fill="none" d="M294 27A54 54 0 0 0 300 127M347 8A58 58 0 0 1 349 111" stroke="#f6efc9" stroke-width="6"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#071932"/></g>
 </svg>
 <div><p>A relay station above the hills.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #08152c l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,13.0vw,13rem)/.98 'Archivo Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(6.89vw,17dvh)}main{gap:1em;align-content:end}svg{margin-left:15vw}h1{font-size:11dvh}div{padding-top:.45rem;border-top:1px solid}}
 @media(prefers-reduced-motion:no-preference){
 .spin{animation:roll 10s linear infinite}@keyframes roll{to{rotate:360deg}}

 }
</style>
