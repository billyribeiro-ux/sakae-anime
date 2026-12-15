<script lang="ts">
  import '@fontsource-variable/fraunces';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <aside><small>Fairground views　/　02</small><h1>Regatta</h1></aside>
 <svg viewBox="0 0 600 600" role="img" aria-label="A race by the last light of day.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#8b3762"/><stop offset=".65" stop-color="#f5ae72"/><stop offset="1" stop-color="#35152b"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#fff1b9" opacity=".47"/>{/each}<circle cx="390" cy="284" r="121" fill="#fff1b9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 327H1470V1000H-810Z" fill="#81424c"/>{#each Array(71) as _, i (i)}<rect x={157*i%1503-458} y={i*i*79%199+328} width={i%9*7+6} height="2" fill="#f5ae72" opacity=".73"/>{/each}{#each Array(19) as _, i (i)}<rect x={390-32+i*37%50} y={327+i*6} width={33+i%4*10} height="2" fill="#fff1b9"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="sway" style="transform-origin:300px 300px"><g transform="translate(254 371) scale(1.21)"><path d="M-93 0L-51 39H77L110 0Z" fill="#35152b"/>
    <path d="M-3 -210V0H3V-210Z" fill="#35152b"/>
    <path d="M6 -172L79 -12H6Z" fill="#fff1b9"/>
    <path d="M-9 -147L-81 -16H-10Z" fill="#ca6147"/></g><g transform="translate(446 405) scale(0.61)"><path d="M-93 0L-51 39H77L110 0Z" fill="#35152b"/>
    <path d="M-3 -210V0H3V-210Z" fill="#35152b"/>
    <path d="M6 -172L79 -12H6Z" fill="#fff1b9"/>
    <path d="M-9 -147L-81 -16H-10Z" fill="#ca6147"/></g></g><g transform="translate(62 352) scale(0.42)"><path d="M-93 0L-51 39H77L110 0Z" fill="#35152b"/>
    <path d="M-3 -210V0H3V-210Z" fill="#35152b"/>
    <path d="M6 -172L79 -12H6Z" fill="#fff1b9"/>
    <path d="M-9 -147L-81 -16H-10Z" fill="#ca6147"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#35152b"/></g>
 </svg>
 <footer><p>A race by the last light of day.</p><label>Pan<input type="range" bind:value={position}/></label></footer>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #8b3762 l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:570 clamp(3rem,16.71vw,13rem)/.98 'Fraunces Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 footer{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){footer{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(8.86vw,17dvh)}aside{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between}h1{font-size:10dvh}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
