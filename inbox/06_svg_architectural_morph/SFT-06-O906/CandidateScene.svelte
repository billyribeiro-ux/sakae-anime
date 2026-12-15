<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　06</span><h1>Hopper</h1></div>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A long-eared magician finds a card.">
 
 <g class="star">
 <path d="M125 444H466L425 563H155Z" fill="#191429"/>
    <path d="M79 425H508V463H79Z" fill="#191429"/>
    <path d="M132 467H459V491H135Z" fill="#fff0b9"/><g class="sway" style="transform-origin:295px 405px"><ellipse cx="295" cy="374" rx="91" ry="111" fill="#fff0b9"/>
    <circle cx="288" cy="245" r="116" fill="#fff0b9"/>
    <ellipse cx="235" cy="134" rx="36" ry="134" fill="#fff0b9"/>
    <ellipse cx="351" cy="121" rx="35" ry="118" fill="#fff0b9"/>
    <ellipse cx="236" cy="114" rx="18" ry="64" fill="#6d2436"/>
    <ellipse cx="349" cy="110" rx="14" ry="68" fill="#6d2436"/>
    <circle cx="249" cy="249" r="12" fill="#191429"/>
    <circle cx="318" cy="249" r="12" fill="#191429"/>
    <path d="M259 282H308L285 307Z" fill="#191429"/>
    <circle cx="199" cy="281" r="18" fill="#6d2436"/></g><g class="arm" style="transform-origin:389px 368px"><path d="M352 329L435 217L545 267L480 384Z" fill="#191429"/>
    <path d="M444 240L517 270L467 358L383 319Z" fill="#fff0b9"/>
    <path d="M442 319Q383 259 451 283Q508 263 442 319" fill="#e84330"/>
    <circle cx="395" cy="357" r="30" fill="#fff0b9"/></g>
 </g>
 
 </svg>
 </article>
 <aside><p>A long-eared magician finds a card.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Draw a card'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #e84330 l c h);color:#fff0b9;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,divINGvw,12rem)/.93 'Bricolage Grotesque Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#fff0b9;color:#e84330;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.16) rotate(-9deg)}
 .active .arm{transform:rotate(45deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 2.25s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-12deg}to{rotate:12deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.83vw,15dvh)}
 main{align-content:center;gap:2.4rem}article{position:absolute;right:2vw;top:50%;translate:0 -50%}svg{width:min(56vw,91dvh)}
 }
 
</style>
