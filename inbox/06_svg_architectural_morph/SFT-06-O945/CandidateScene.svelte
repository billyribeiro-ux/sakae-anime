<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <aside><small>Fairground views　/　20</small><h1>Moonrise</h1></aside>
 <svg viewBox="0 0 600 600" role="img" aria-label="A single rower crosses the bay.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#191037"/><stop offset=".65" stop-color="#ed5573"/><stop offset="1" stop-color="#110e2c"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#ffeeb7"/>{/each}<circle cx="282" cy="260" r="133" fill="#ffeeb7"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 327H1470V1000H-810Z" fill="#48296c"/>{#each Array(71) as _, i (i)}<rect x={157*i%1503-458} y={i*i*79%199+328} width={i%9*7+6} height="2" fill="#ed5573" opacity=".73"/>{/each}{#each Array(19) as _, i (i)}<rect x={282-32+i*37%50} y={327+i*6} width={33+i%4*10} height="2" fill="#ffeeb7"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <path d="M42 387H557Q502 490 91 422Z" fill="#110e2c"/>
    <circle cx="310" cy="310" r="29" fill="#110e2c"/>
    <path d="M260 391L284 336H326L358 401Z" fill="#110e2c"/><g class="arm" style="transform-origin:312px 380px"><path d="M232 320L425 450L463 478L418 467L215 329Z" fill="#110e2c"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#110e2c"/></g>
 </svg>
 <footer><p>A single rower crosses the bay.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #191037 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:400 clamp(3rem,14.62vw,13rem)/.98 'Instrument Serif',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(7.75vw,17dvh)}aside{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between}h1{font-size:10dvh}}
 @media(prefers-reduced-motion:no-preference){
 .arm{animation:float 2.4s ease-in-out infinite alternate}@keyframes float{from{rotate:-7deg}to{rotate:7deg}}

 }
</style>
