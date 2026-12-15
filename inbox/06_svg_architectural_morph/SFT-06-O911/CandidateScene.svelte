<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　11</span><h1>Moth</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A moth circles the flame.">
 <circle cx="300" cy="300" r="278" fill="#91d3c2"/>
 <g class="star">
 <path d="M270 580H330V490H270Z" fill="#211733"/>
    <path d="M301 497Q245 461 304 398Q355 471 301 497" fill="#ed6045"/><g class="arm" style="transform-origin:300px 279px"><path d="M300 330Q68 410 53 185Q166 26 300 253Z" fill="#973764"/>
    <circle cx="169" cy="208" r="65" fill="#fce3a0"/>
    <circle cx="169" cy="208" r="42" fill="#211733"/>
    <circle cx="177" cy="194" r="20" fill="#ed6045"/>
    <path d="M300 310Q101 299 159 422Q220 506 300 310" fill="#ed6045"/></g><g class="sway" style="transform-origin:300px 279px"><path d="M300 330Q532 410 547 185Q434 26 300 253Z" fill="#211733"/>
    <circle cx="431" cy="208" r="65" fill="#fce3a0"/>
    <circle cx="431" cy="208" r="42" fill="#973764"/>
    <circle cx="427" cy="194" r="20" fill="#ed6045"/>
    <path d="M300 310Q499 299 441 422Q380 506 300 310" fill="#ed6045"/></g><ellipse cx="300" cy="287" rx="22" ry="89" fill="#211733"/>
    <circle cx="300" cy="196" r="31" fill="#211733"/>
    <path fill="none" d="M300 200Q276 122 219 121M298 198Q316 121 380 123" stroke="#211733" stroke-width="6"/>
 </g>
 
 </svg>
 </section>
 <aside><p>A moth circles the flame.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Flutter'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #211733 l c h);color:#fce3a0;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:400 clamp(2.8rem,headerINGvw,12rem)/.93 'Instrument Serif',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#fce3a0;color:#211733;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.16) rotate(-9deg)}
 .active .arm{transform:rotate(45deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 2.02s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-9deg}to{rotate:9deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{align-content:center;gap:2.4rem}section{position:absolute;right:2vw;top:50%;translate:0 -50%}svg{width:min(56vw,91dvh)}
 }
 
</style>
