<script lang="ts">
  import '@fontsource-variable/archivo';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　25</span><h1>Faro</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A lighthouse keeper on stilts.">
 <circle cx="245" cy="257" r="221" fill="#fff5d0"/>
    <circle cx="166" cy="209" r="166" fill="#c42820"/>
 <g class="star">
 <path d="M213 542L274 297L297 309L234 551ZM352 306L432 553L411 559L325 307Z" fill="#3c1b30"/>
    <path d="M215 325L256 177L356 178L393 325Z" fill="#d86d3c"/>
    <circle cx="301" cy="136" r="64" fill="#3c1b30"/>
    <circle cx="313" cy="136" r="42" fill="#fff5d0"/>
    <circle cx="330" cy="133" r="9" fill="#3c1b30"/>
    <path d="M231 122L256 50H341L392 94Z" fill="#3c1b30"/><g class="arm" style="transform-origin:353px 215px"><path d="M351 192L485 144L492 170L349 235Z" fill="#3c1b30"/>
    <path d="M445 175H536L542 301H438Z" fill="#3c1b30"/>
    <path d="M463 199H516V274H462Z" fill="#fff5d0"/>
    <circle cx="495" cy="235" r="20" fill="#c42820"/></g><g class="sway" style="transform-origin:247px 199px"><path d="M251 213Q126 197 120 332L49 301Q47 159 251 194Z" fill="#c42820"/></g>
 </g>
 
 </svg>
 </figure>
 <footer><p>A lighthouse keeper on stilts.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Signal'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f3bca3 l c h);color:#3c1b30;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,headerINGvw,12rem)/.93 'Archivo Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#3c1b30;color:#f3bca3;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-25px) scale(1.14)}
 .active .arm{transform:rotate(62deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.1s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-7deg}to{rotate:7deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{display:flex;align-items:center;justify-content:space-between;padding-inline:4vw}header{writing-mode:vertical-rl}svg{width:min(57vw,90dvh)}h1{font-size:min(13dvh,27.5dvh)}footer{max-width:19vw}
 }
 
</style>
