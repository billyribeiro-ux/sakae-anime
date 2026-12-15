<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　10</small><h1>Zephyr</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="The first ascent of the balloon race.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#67214f"/><stop offset=".65" stop-color="#fc7549"/><stop offset="1" stop-color="#24162c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#ffe293" opacity=".47"/>{/each}<circle cx="378" cy="210" r="144" fill="#ffe293"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-755 603Q-245 111 304 314T1420 336V1000H-755Z" fill="#b63e51"/>
    <path d="M-704 478Q-354 590 241 391Q690 246 1408 440V1105H-704Z" fill="#572244"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="sway" style="transform-origin:300px 300px"><path d="M229 372L199 260H207L237 372ZM306 373L362 229H371L315 374Z" fill="#24162c"/>
    <ellipse cx="274" cy="216" rx="129" ry="142" fill="#ffe293"/>
    <ellipse cx="274" cy="216" rx="82" ry="142" fill="#b63e51"/>
    <ellipse cx="274" cy="216" rx="38" ry="142" fill="#ffe293"/>
    <path d="M231 369H316V417H231Z" fill="#24162c"/></g><g class="arm" style="transform-origin:491px 410px"><ellipse cx="491" cy="300" rx="52" ry="61" fill="#24162c"/>
    <ellipse cx="491" cy="300" rx="24" ry="60" fill="#ffe293"/>
    <path d="M470 369H510V395H470Z" fill="#24162c"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#24162c"/></g>
 </svg>
 <footer><p>The first ascent of the balloon race.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #67214f l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:400 clamp(3rem,19.5vw,13rem)/.98 'Instrument Serif',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(10.33vw,17dvh)}section{writing-mode:vertical-rl;position:absolute;left:4vw;top:5dvh}footer{margin-top:70dvh;align-items:end;flex-direction:column;text-align:right}h1{font-size:11dvh}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}
.arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
