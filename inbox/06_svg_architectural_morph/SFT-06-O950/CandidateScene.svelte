<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let position=$state(50);
 const dx=$derived(position-50);
</script>
<main>
 <section><small>Fairground views　/　25</small><h1>Daybreak</h1></section>
 <svg viewBox="0 0 600 600" role="img" aria-label="The last visitors leave by airship.">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="#08152c"/><stop offset=".65" stop-color="#47a7b3"/><stop offset="1" stop-color="#071932"/></linearGradient></defs>
 <rect x="-810" y="-130" width="2220" height="818" fill="url(#wash)"/>
 <g transform={'translate('+dx*.31+' 0)'}>{#each Array(8) as _, i (i)}<ellipse cx={i*309%1371-389} cy={i*61%211+98} rx={35+i*8} ry={2+i%4} fill="#f6efc9" opacity=".47"/>{/each}<circle cx="389" cy="276" r="155" fill="#f6efc9"/></g>
 <g transform={'translate('+dx*.78+' 0)'}>{#each Array(59) as _, i (i)}<rect x={i*29-510} y={290+(i*i*43)%124} width={21+i%21} height="340" fill="#153955" opacity=".68"/>{/each}</g>
 <g transform={'translate('+dx*1.42+' 0)'}>
 <g class="sway" style="transform-origin:300px 300px"><ellipse cx="286" cy="212" rx="241" ry="94" fill="#071932"/>
    <ellipse cx="301" cy="213" rx="225" ry="41" fill="#f6efc9"/>
    <path d="M49 204L4 116L112 151L150 214L25 310ZM222 286H354L322 343H238Z" fill="#071932"/>
    <circle cx="265" cy="319" r="10" fill="#f6efc9"/>
    <circle cx="304" cy="319" r="10" fill="#f6efc9"/>
    <path d="M366 211L465 181L429 242Z" fill="#1d798b"/></g></g>
 <g transform={'translate('+dx*2.6+' 0)'}><path d="M-799 457Q-56 442 297 457T1424 436V1429H-799Z" fill="#071932"/></g>
 </svg>
 <div><p>The last visitors leave by airship.</p><label>Pan<input type="range" bind:value={position}/></label></div>
</main>
<style>
 main{isolation:isolate;position:relative;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;gap:47dvh;padding:5dvh 5vw;background:oklch(from #08152c l c h);font:500 16px system-ui;color:#fff9eb}
 svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:min(110vw,100dvh);overflow:visible;z-index:-2}
 main:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#10042080,transparent 29%,transparent 69%,#110a1c99)}
 h1{font:400 clamp(3rem,14.62vw,13rem)/.98 'Instrument Serif',serif;letter-spacing:-.054em;margin:.13em 0 0}
 small{font:550 clamp(.65rem,.95vw,1rem) monospace;letter-spacing:.095em;text-transform:uppercase}
 div{display:flex;align-items:start;gap:.7rem;flex-direction:column}
 p{font-size:clamp(1.05rem,1.4vw,1.68rem);max-width:25ch;margin:0;text-wrap:balance}
 label{display:flex;align-items:center;gap:1.3rem}input{min-height:48px;width:clamp(164px,18vw,275px);accent-color:#fff9ef;cursor:ew-resize;margin:0}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.33)}}
 @media(min-width:870px) and (orientation:landscape){div{flex-direction:row;align-items:center;justify-content:space-between}h1{font-size:min(7.75vw,17dvh)}svg{margin-left:16vw}}
 @media(prefers-reduced-motion:no-preference){
 .sway{animation:drift 6s ease-in-out infinite alternate}@keyframes drift{from{translate:-22px 1px}to{translate:27px -9px}}

 }
</style>
