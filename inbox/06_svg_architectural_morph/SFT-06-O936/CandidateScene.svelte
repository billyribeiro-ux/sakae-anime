<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <aside><small>Fairground views　/　11</small><h1>Grotto</h1></aside>
 <svg viewBox="0 0 600 600" role="img" aria-label="The mouth of the cave glitters.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#08152c"/><stop offset=".65" stop-color="#47a7b3"/><stop offset="1" stop-color="#071932"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(108) as _, i (i)}<circle cx={i*131%1500-450} cy={i*i*41%810-460} r={i%3*.48+.4} fill="#f6efc9"/>{/each}<circle cx="212" cy="298" r="65" fill="#f6efc9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}><path d="M-810 327H1470V1000H-810Z" fill="#153955"/>{#each Array(71) as _, i (i)}<rect x={157*i%1503-458} y={i*i*79%199+328} width={i%9*7+6} height="2" fill="#47a7b3" opacity=".73"/>{/each}{#each Array(19) as _, i (i)}<rect x={212-32+i*37%50} y={327+i*6} width={33+i%4*10} height="2" fill="#f6efc9"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="sway" style="transform-origin:300px 300px"><circle cx="174" cy="278" r="5" fill="#f6efc9"/>
    <circle cx="435" cy="312" r="6" fill="#f6efc9"/>
    <circle cx="212" cy="269" r="4" fill="#f6efc9"/>
    <circle cx="326" cy="271" r="6" fill="#f6efc9"/>
    <circle cx="298" cy="354" r="5" fill="#f6efc9"/></g><g transform="translate(321 337) scale(0.44)"><path d="M-93 0L-51 39H77L110 0Z" fill="#071932"/>
    <path d="M-3 -210V0H3V-210Z" fill="#071932"/>
    <path d="M6 -172L79 -12H6Z" fill="#f6efc9"/>
    <path d="M-9 -147L-81 -16H-10Z" fill="#1d798b"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-820 -760H1450V950H-820ZM35 527L506 574L546 283L435 149L364 184L342 63L289 144L223 124L56 207Z" fill-rule="evenodd" fill="#071932"/></g>
 </svg>
 <div><p>The mouth of the cave glitters.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #08152c l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:730 clamp(3rem,19.5vw,13rem)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(10.33vw,17dvh)}main{gap:1em;align-content:end}svg{margin-left:15vw}h1{font-size:11dvh}div{padding-top:.45rem;border-top:1px solid}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
