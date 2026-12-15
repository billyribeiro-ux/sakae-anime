<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　07</span><h1>Aviator</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A daring pilot in a tin aeroplane.">
 <circle cx="294" cy="310" r="253" fill="#734e8f"/>
    <circle cx="160" cy="150" r="61" fill="#f7c477"/>
 <g class="star">
 <path d="M34 301H511L468 422L114 366L47 357Z" fill="#ec8681"/>
    <path d="M62 345L36 210H120L139 310Z" fill="#27264b"/>
    <path d="M143 325L379 325L246 461H114L242 362Z" fill="#eae5fa"/>
    <circle cx="326" cy="266" r="58" fill="#ec8681"/>
    <circle cx="348" cy="270" r="37" fill="#eae5fa"/>
    <path d="M314 241H389V265H320Z" fill="#27264b"/>
    <circle cx="362" cy="252" r="18" fill="#f7c477"/><g class="sway" style="transform-origin:287px 271px"><path d="M304 285Q148 219 195 174Q144 126 56 143Q189 124 221 153Q218 209 306 267Z" fill="#eae5fa"/></g><g class="arm" style="transform-origin:520px 333px"><ellipse cx="520" cy="333" rx="15" ry="142" fill="#eae5fa"/>
    <circle cx="520" cy="333" r="41" fill="#27264b"/>
    <circle cx="520" cy="333" r="14" fill="#ec8681"/></g>
 </g>
 
 </svg>
 </figure>
 <footer><p>A daring pilot in a tin aeroplane.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Bank left'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #27264b l c h);color:#eae5fa;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,headerINGvw,12rem)/.93 'Rethink Sans Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#eae5fa;color:#27264b;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-38px) rotate(11deg)}
 .active .arm{transform:rotate(-69deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.1s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-9deg}to{rotate:9deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(6.71vw,15dvh)}
 main{justify-items:end;text-align:right}figure{position:absolute;left:3vw;top:50%;translate:0 -50%}svg{width:min(57vw,89dvh)}footer{align-items:end}
 }
 
</style>
