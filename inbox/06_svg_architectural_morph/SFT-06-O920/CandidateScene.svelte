<script lang="ts">
  import '@fontsource-variable/fraunces';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　20</span><h1>Nova</h1></div>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A moon walker plants a flag.">
 <circle cx="300" cy="290" r="260" fill="#38647c"/>
 <g class="star">
 <path d="M211 276H372V479H211Z" fill="#e4fcde"/>
    <path d="M247 301H332V362H247Z" fill="#38647c"/>
    <circle cx="265" cy="319" r="11" fill="#f9686b"/>
    <path d="M219 432L142 514L199 554L268 468ZM301 451L355 552L448 510L350 413Z" fill="#e4fcde"/><g class="sway" style="transform-origin:278px 276px"><circle cx="274" cy="179" r="125" fill="#e4fcde"/>
    <ellipse cx="284" cy="181" rx="99" ry="81" fill="#162740"/>
    <ellipse cx="327" cy="158" rx="44" ry="13" fill="#e89741"/>
    <circle cx="270" cy="211" r="7" fill="#f9686b"/></g><g class="arm" style="transform-origin:350px 353px"><path d="M458 105H468V532H458Z" fill="#38647c"/>
    <path d="M468 107L589 135L465 204Z" fill="#f9686b"/>
    <path d="M335 331H463V363H347Z" fill="#e4fcde"/>
    <circle cx="464" cy="341" r="28" fill="#e89741"/></g>
 </g>
 
 </svg>
 </section>
 <footer><p>A moon walker plants a flag.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Wave'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #162740 l c h);color:#e4fcde;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,divINGvw,12rem)/.93 'Fraunces Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#e4fcde;color:#162740;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-25px) scale(1.14)}
 .active .arm{transform:rotate(62deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.33s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-5deg}to{rotate:5deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{display:flex;align-items:center;justify-content:space-between;padding-inline:4vw}div{writing-mode:vertical-rl}svg{width:min(57vw,90dvh)}h1{font-size:min(13dvh,27.5dvh)}footer{max-width:19vw}
 }
 
</style>
