<script lang="ts">
  import '@fontsource-variable/fraunces';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <header><small>Fairground views　/　12</small><h1>Treetops</h1></header>
 <svg viewBox="0 0 600 600" role="img" aria-label="A tree house glowing after hours.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#124447"/><stop offset=".65" stop-color="#f6ca62"/><stop offset="1" stop-color="#0c2832"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#fff2ce"/>{/each}<circle cx="388" cy="230" r="146" fill="#fff2ce"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 1200V384L-801 384 -557 383 -312 305 -68 308 177 370 421 330 666 297 910 360 1155 376 1399 347V1200Z" fill="#86ae65" opacity="0.76"/><path d="M-810 1200V397L-801 397 -557 398 -312 416 -68 410 177 402 421 383 666 419 910 361 1155 389 1399 434V1200Z" fill="#0d584b" opacity="0.99"/></g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M278 458L268 117H309L317 458Z" fill="#0c2832"/>
    <circle cx="253" cy="169" r="94" fill="#0c2832"/>
    <circle cx="363" cy="119" r="63" fill="#0c2832"/>
    <circle cx="196" cy="116" r="50" fill="#0d584b"/>
    <path d="M163 259H436V351H163Z" fill="#0c2832"/>
    <path d="M121 259L302 147L463 259Z" fill="#86ae65"/>
    <path d="M211 288H240V327H211ZM251 288H280V327H251ZM349 288H378V327H349Z" fill="#fff2ce"/>
    <path fill="none" d="M343 367V481M386 367V481" stroke="#0c2832" stroke-width="6"/>{#each Array(6) as _, i (i)}<rect x="342" y={355+i*18} width="47" height="6" fill="#0c2832"/>{/each}<g class="sway" style="transform-origin:300px 300px"><circle cx="435" cy="339" r="6" fill="#fff2ce"/>
    <circle cx="472" cy="297" r="9" fill="#fff2ce"/>
    <circle cx="143" cy="209" r="5" fill="#fff2ce"/>
    <circle cx="110" cy="162" r="7" fill="#fff2ce"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-732 412L116 452L641 462L1326 311V1154H-732Z" fill="#0c2832"/><g transform="translate(10 455) scale(2)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g><g transform="translate(558 487) scale(1.4)"><path d="M-4 0V-152H4V0Z" fill="#0c2832"/>
    <path d="M-37 -21L0 -168L37 -21Z" fill="#0c2832"/></g></g>
 </svg>
 <footer><p>A tree house glowing after hours.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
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
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(7.75vw,17dvh)}header{text-align:right}svg{margin-left:-12vw}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
