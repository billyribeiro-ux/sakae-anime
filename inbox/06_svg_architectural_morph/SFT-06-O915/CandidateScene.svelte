<script lang="ts">
  import '@fontsource-variable/archivo';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　15</span><h1>Ribbon</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A gymnast rides a scarlet hoop.">
 <path d="M298 1H304V112H298Z" fill="#3c1b30"/>
    <circle cx="300" cy="324" r="180" fill="#fff5d0"/>
 <g class="star">
 <g class="arm" style="transform-origin:300px 317px"><path fill="none" d="M299 553A224 224 0 1 1 300 553" stroke="#c42820" stroke-width="9"/>
    <path d="M209 509L232 369L347 274L468 183L482 203L365 326L255 396Z" fill="#3c1b30"/>
    <path d="M192 425L260 309L385 375Z" fill="#d86d3c"/>
    <circle cx="332" cy="219" r="46" fill="#3c1b30"/>
    <circle cx="347" cy="225" r="34" fill="#f3bca3"/>
    <circle cx="354" cy="222" r="6" fill="#3c1b30"/>
    <path d="M354 328L421 467L399 486L300 345Z" fill="#3c1b30"/></g><g class="sway" style="transform-origin:286px 210px"><path d="M282 211C290 75 89 130 162 251Q193 154 282 211" fill="#c42820"/></g>
 </g>
 
 </svg>
 </article>
 <footer><p>A gymnast rides a scarlet hoop.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Somersault'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f3bca3 l c h);color:#3c1b30;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,headerINGvw,12rem)/.93 'Archivo Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#3c1b30;color:#f3bca3;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-25px) scale(1.14)}
 .active .arm{transform:rotate(62deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.56s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-9deg}to{rotate:9deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.83vw,15dvh)}
 main{display:flex;align-items:center;justify-content:space-between;padding-inline:4vw}header{writing-mode:vertical-rl}svg{width:min(57vw,90dvh)}h1{font-size:min(13dvh,18.33dvh)}footer{max-width:19vw}
 }
 
</style>
