<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　02</span><h1>Pepper</h1></div>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A red fox listens for a distant drum.">
 <path d="M49 554V273A251 251 0 0 1 551 273V554Z" fill="#83464e"/>
 <g class="star">
 <g class="arm" style="transform-origin:299px 394px"><path d="M311 410C-57 513 218 178 28 110Q137 117 117 34Q337 183 186 319Q250 296 343 342Z" fill="#e3472b"/>
    <path d="M29 111Q157 170 127 206L225 141Q189 65 117 34Q146 118 29 111" fill="#ffe8ab"/></g><path d="M154 497Q191 300 355 295Q438 344 408 497Z" fill="#e3472b"/>
    <path d="M201 496H463Q436 438 365 459L348 406L304 491" fill="#2c1b28"/>
    <path d="M328 297Q326 429 402 425L443 288Z" fill="#ffe8ab"/><g class="sway" style="transform-origin:360px 280px"><path d="M221 103L355 183L501 62L467 254L384 349L238 248Z" fill="#e3472b"/>
    <path d="M252 144L312 189L256 197ZM469 119L426 174L454 183Z" fill="#2c1b28"/>
    <path d="M235 215L361 273L475 198L455 294L377 354L253 272Z" fill="#ffe8ab"/>
    <circle cx="379" cy="324" r="21" fill="#2c1b28"/>
    <ellipse cx="321" cy="232" rx="8" ry="19" fill="#2c1b28"/>
    <ellipse cx="419" cy="224" rx="9" ry="17" fill="#2c1b28"/></g>
 </g>
 
 </svg>
 </section>
 <footer><p>A red fox listens for a distant drum.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Prick up ears'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f6b955 l c h);color:#2c1b28;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,divINGvw,12rem)/.93 'Space Grotesk Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#2c1b28;color:#f6b955;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-38px) rotate(11deg)}
 .active .arm{transform:rotate(-69deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.33s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-12deg}to{rotate:12deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.83vw,15dvh)}
 main{justify-items:end;text-align:right}section{position:absolute;left:3vw;top:50%;translate:0 -50%}svg{width:min(57vw,89dvh)}footer{align-items:end}
 }
 
</style>
