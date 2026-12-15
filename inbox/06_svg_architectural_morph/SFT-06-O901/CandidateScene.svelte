<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　01</span><h1>Pierrot</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A stargazer tilts his painted moon.">
 <circle cx="300" cy="299" r="274" fill="#973764"/>
    <circle cx="300" cy="302" r="229" fill="#91d3c2"/>
 <g class="star">
 <path d="M160 527Q187 331 305 302Q411 316 455 527Z" fill="#211733"/>
    <circle cx="297" cy="402" r="23" fill="#ed6045"/>
    <circle cx="301" cy="470" r="21" fill="#ed6045"/>
    <path d="M169 332L195 293L220 325L274 281L319 335L357 289L379 312L435 293L449 349Z" fill="#fce3a0"/><g class="sway" style="transform-origin:300px 316px"><circle cx="300" cy="225" r="112" fill="#211733"/>
    <circle cx="310" cy="227" r="97" fill="#fce3a0"/>
    <path d="M249 201Q298 139 309 218Q263 184 249 201" fill="#211733"/>
    <ellipse cx="279" cy="223" rx="10" ry="18" fill="#211733"/>
    <ellipse cx="352" cy="222" rx="10" ry="18" fill="#211733"/>
    <circle cx="380" cy="258" r="19" fill="#ed6045"/>
    <circle cx="250" cy="261" r="17" fill="#ed6045"/>
    <path d="M285 273Q326 312 365 265Q331 329 285 273" fill="#211733"/>
    <path d="M186 173L213 54L371 143Z" fill="#211733"/>
    <circle cx="212" cy="56" r="26" fill="#ed6045"/></g><g class="arm" style="transform-origin:389px 406px"><path d="M370 396L470 323L493 354L397 445Z" fill="#211733"/>
    <circle cx="493" cy="338" r="28" fill="#fce3a0"/>
    <path d="M474 316L445 167L461 165L493 332Z" fill="#ed6045"/>
    <path d="M476 110A61 61 0 1 0 509 175Q408 195 476 110" fill="#fce3a0"/></g>
 </g>
 
 </svg>
 </figure>
 <footer><p>A stargazer tilts his painted moon.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Raise the moon'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #211733 l c h);color:#fce3a0;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:400 clamp(2.8rem,headerINGvw,12rem)/.93 'Instrument Serif',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#fce3a0;color:#211733;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.16) rotate(-9deg)}
 .active .arm{transform:rotate(45deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.1s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-7deg}to{rotate:7deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(6.71vw,15dvh)}
 main{align-content:center;gap:2.4rem}figure{position:absolute;right:2vw;top:50%;translate:0 -50%}svg{width:min(56vw,91dvh)}
 }
 
</style>
