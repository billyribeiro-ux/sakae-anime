<script lang="ts">
  import '@fontsource-variable/fraunces';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　18</small><h1>Bonfire</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="The beach lights up after dark.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#67214f"/><stop offset=".65" stop-color="#fc7549"/><stop offset="1" stop-color="#24162c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#ffe293"/>{/each}</g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 327H1470V1000H-810Z" fill="#572244"/>{#each Array(71) as _, i (i)}<rect x={157*i%1503-458} y={i*i*79%199+328} width={i%9*7+6} height="2" fill="#fc7549" opacity=".73"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M96 393L462 442L458 481L123 434ZM109 446L430 372L461 396L128 491Z" fill="#24162c"/><g class="arm" style="transform-origin:296px 399px"><path d="M273 432Q79 333 182 197Q168 303 259 291Q394 201 250 106Q403 153 364 285Q434 277 399 172Q505 328 345 431Z" fill="#b63e51"/>
    <path d="M294 429Q217 341 323 295Q333 362 379 327Q370 412 294 429" fill="#ffe293"/></g><g class="sway" style="transform-origin:300px 300px"><circle cx="239" cy="213" r="8" fill="#ffe293"/>
    <circle cx="410" cy="134" r="14" fill="#fc7549"/>
    <circle cx="277" cy="61" r="6" fill="#ffe293"/>
    <circle cx="365" cy="110" r="8" fill="#fc7549"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-821 426Q103 511 423 461T1451 401V1200H-821Z" fill="#24162c"/></g>
 </svg>
 <footer><p>The beach lights up after dark.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #67214f l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:570 clamp(3rem,16.71vw,13rem)/.98 'Fraunces Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(8.86vw,17dvh)}header{text-align:right}svg{margin-left:-12vw}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}
.arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
