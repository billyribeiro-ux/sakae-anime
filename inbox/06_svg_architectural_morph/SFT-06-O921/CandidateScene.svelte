<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　21</span><h1>Nimbus</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A cloud keeps an umbrella dry.">
 <circle cx="304" cy="298" r="282" fill="#211733"/>
 <g class="star">
 <path d="M282 172V437Q282 517 382 478V450Q306 489 306 421V172Z" fill="#973764"/>
    <path d="M36 230Q250 -113 568 230Q469 187 383 246Q292 197 217 246Q164 197 36 230" fill="#ed6045"/><g class="arm" style="transform-origin:279px 319px"><circle cx="203" cy="353" r="65" fill="#fce3a0"/>
    <circle cx="267" cy="324" r="83" fill="#fce3a0"/>
    <circle cx="346" cy="352" r="69" fill="#fce3a0"/>
    <circle cx="406" cy="387" r="41" fill="#fce3a0"/>
    <path d="M171 351H411V423H171Z" fill="#fce3a0"/>
    <circle cx="244" cy="364" r="11" fill="#211733"/>
    <circle cx="314" cy="364" r="11" fill="#211733"/>
    <circle cx="274" cy="391" r="13" fill="#ed6045"/></g><g class="sway" style="transform-origin:290px 240px"><path d="M102 268Q46 363 102 350Q159 352 102 268M467 282Q412 375 467 362Q519 371 467 282M203 443Q151 533 203 527Q254 520 203 443Z" fill="#91d3c2"/></g>
 </g>
 
 </svg>
 </article>
 <footer><p>A cloud keeps an umbrella dry.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Make rain'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #211733 l c h);color:#fce3a0;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:400 clamp(2.8rem,headerINGvw,12rem)/.93 'Instrument Serif',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#fce3a0;color:#211733;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.16) rotate(-9deg)}
 .active .arm{transform:rotate(45deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.56s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-7deg}to{rotate:7deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.83vw,15dvh)}
 main{align-content:center;gap:2.4rem}article{position:absolute;right:2vw;top:50%;translate:0 -50%}svg{width:min(56vw,91dvh)}
 }
 
</style>
