<script lang="ts">
  import '@fontsource-variable/newsreader';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　03</span><h1>Nautilus</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A sailor rides a mechanical whale.">
 <circle cx="300" cy="285" r="223" fill="#ffc959"/>
 <g class="star">
 <path d="M82 332Q107 185 285 205Q404 213 476 330L550 269L527 391Q221 570 96 411Z" fill="#17263e"/>
    <path d="M95 369Q258 438 435 368Q296 503 123 420Z" fill="#d5e6ec"/>
    <circle cx="190" cy="313" r="32" fill="#ffc959"/>
    <circle cx="183" cy="309" r="13" fill="#17263e"/>
    <path d="M189 201H309L301 215H200Z" fill="#f04b37"/>
    <circle cx="247" cy="147" r="45" fill="#17263e"/>
    <path d="M202 152Q244 126 267 185L213 182Z" fill="#ffc959"/>
    <path d="M194 113L225 60L288 109Z" fill="#17263e"/><g class="arm" style="transform-origin:510px 342px"><path d="M470 334L482 237L425 170Q486 144 506 229Q515 152 591 176L525 272L536 372Z" fill="#17263e"/></g><g class="sway" style="transform-origin:140px 208px"><path d="M125 205Q129 100 50 128Q111 59 141 161Q124 56 178 56Q158 97 153 197Z" fill="#685f98"/></g>
 </g>
 
 </svg>
 </article>
 <footer><p>A sailor rides a mechanical whale.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Dive'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #d5e6ec l c h);color:#17263e;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,headerINGvw,12rem)/.93 'Newsreader Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#17263e;color:#d5e6ec;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:rotate(13deg) scale(.79)}
 .active .arm{transform:rotate(91deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.56s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-9deg}to{rotate:9deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(5.88vw,15dvh)}
 main{justify-items:center;padding-block:3dvh;text-align:center}footer{flex-direction:row;align-items:center}p{max-width:none}svg{width:62dvh}h1{font-size:10dvh;font-style:italic}
 }
 
</style>
