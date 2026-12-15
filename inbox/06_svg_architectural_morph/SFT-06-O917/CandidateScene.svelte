<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　17</span><h1>Cleo</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A seahorse plays the cornet.">
 <circle cx="300" cy="312" r="255" fill="#734e8f"/>
 <g class="star">
 <path d="M281 152C-31 456 516 619 394 416Q376 395 349 425Q337 460 380 468C114 493 405 281 317 166Z" fill="#f7c477"/>
    <path d="M222 249L118 199L145 333L81 373L256 420Z" fill="#ec8681"/><g class="sway" style="transform-origin:291px 195px"><circle cx="302" cy="179" r="84" fill="#f7c477"/>
    <path d="M340 160L432 213L407 240L298 218Z" fill="#f7c477"/>
    <circle cx="321" cy="157" r="17" fill="#27264b"/>
    <circle cx="323" cy="151" r="6" fill="#eae5fa"/>
    <path d="M235 142L187 101L238 109L240 38L280 92L332 55L308 119Z" fill="#ec8681"/></g><g class="arm" style="transform-origin:409px 226px"><path d="M399 211Q509 240 545 155L564 338Q513 254 398 240Z" fill="#eae5fa"/>
    <circle cx="426" cy="313" r="36" fill="#eae5fa"/>
    <circle cx="426" cy="313" r="19" fill="#27264b"/></g>
 </g>
 
 </svg>
 </section>
 <aside><p>A seahorse plays the cornet.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Play'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #27264b l c h);color:#eae5fa;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,headerINGvw,12rem)/.93 'Rethink Sans Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#eae5fa;color:#27264b;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-38px) rotate(11deg)}
 .active .arm{transform:rotate(-69deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 2.02s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-7deg}to{rotate:7deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{justify-items:end;text-align:right}section{position:absolute;left:3vw;top:50%;translate:0 -50%}svg{width:min(57vw,89dvh)}aside{align-items:end}
 }
 
</style>
