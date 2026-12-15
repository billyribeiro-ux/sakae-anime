<script lang="ts">
  import '@fontsource-variable/archivo';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　05</span><h1>Dandy</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A peacock unfurls his painted fan.">
 <path d="M8 290L252 28L584 135L552 530L87 564Z" fill="#fff5d0"/>
 <g class="star">
 <g class="arm" style="transform-origin:300px 327px">{#each Array(10) as _, i (i)}<g transform={"rotate(" + i * 36.0 + " 300 327)"}><path d="M300 326Q240 39 304 26Q364 45 300 326" fill="#c42820"/>
    <ellipse cx="299" cy="92" rx="29" ry="47" fill="#fff5d0"/>
    <ellipse cx="300" cy="98" rx="19" ry="31" fill="#3c1b30"/>
    <circle cx="300" cy="101" r="12" fill="#d86d3c"/></g>{/each}</g><ellipse cx="302" cy="338" rx="83" ry="140" fill="#3c1b30"/>
    <path d="M272 431L253 293L290 248L347 407Z" fill="#d86d3c"/>
    <path d="M280 431V557H232L241 540H263V433ZM339 435V551H394L390 535H354V430Z" fill="#3c1b30"/><g class="sway" style="transform-origin:338px 282px"><path d="M339 326Q269 230 336 163L375 189Q320 250 367 311Z" fill="#3c1b30"/>
    <circle cx="354" cy="170" r="45" fill="#3c1b30"/>
    <circle cx="367" cy="161" r="12" fill="#fff5d0"/>
    <path d="M393 160L450 193H391Z" fill="#d86d3c"/>
    <path d="M354 149L325 97L327 134L297 109Z" fill="#3c1b30"/></g>
 </g>
 
 </svg>
 </section>
 <aside><p>A peacock unfurls his painted fan.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Strut'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f3bca3 l c h);color:#3c1b30;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,headerINGvw,12rem)/.93 'Archivo Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#3c1b30;color:#f3bca3;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-25px) scale(1.14)}
 .active .arm{transform:rotate(62deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 2.02s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-7deg}to{rotate:7deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(9.4vw,15dvh)}
 main{display:flex;align-items:center;justify-content:space-between;padding-inline:4vw}header{writing-mode:vertical-rl}svg{width:min(57vw,90dvh)}h1{font-size:min(13dvh,22.0dvh)}aside{max-width:19vw}
 }
 
</style>
