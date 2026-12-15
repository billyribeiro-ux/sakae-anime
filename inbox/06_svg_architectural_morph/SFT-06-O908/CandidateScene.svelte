<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　08</span><h1>Morris</h1></div>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="The strongman lifts a pair of circus bells.">
 <path d="M49 554V273A251 251 0 0 1 551 273V554Z" fill="#367c72"/>
 <g class="star">
 <path d="M218 239H399L339 410H256Z" fill="#152f2d"/>
    <path d="M219 277H389V302H231ZM244 330H367V351H251Z" fill="#e56841"/>
    <path d="M248 390L154 542H251L280 433L363 543H462L352 396Z" fill="#152f2d"/>
    <circle cx="301" cy="183" r="73" fill="#152f2d"/>
    <circle cx="300" cy="204" r="52" fill="#f7dfad"/>
    <circle cx="284" cy="190" r="7" fill="#152f2d"/>
    <circle cx="317" cy="190" r="7" fill="#152f2d"/>
    <ellipse cx="279" cy="212" rx="32" ry="14" fill="#152f2d"/>
    <ellipse cx="327" cy="212" rx="32" ry="14" fill="#152f2d"/><g class="arm" style="transform-origin:300px 280px"><path d="M89 272H508V293H89Z" fill="#152f2d"/>
    <circle cx="90" cy="284" r="73" fill="#152f2d"/>
    <circle cx="509" cy="284" r="73" fill="#152f2d"/>
    <circle cx="90" cy="284" r="41" fill="#367c72"/>
    <circle cx="509" cy="284" r="41" fill="#367c72"/>
    <circle cx="80" cy="273" r="12" fill="#fff4e4"/>
    <circle cx="497" cy="276" r="12" fill="#fff4e4"/>
    <circle cx="190" cy="283" r="29" fill="#e56841"/>
    <circle cx="411" cy="283" r="29" fill="#e56841"/></g><g class="sway" style="transform-origin:300px 159px"><path d="M239 151L270 77L356 105V151Z" fill="#e56841"/>
    <circle cx="332" cy="81" r="26" fill="#367c72"/></g>
 </g>
 
 </svg>
 </section>
 <footer><p>The strongman lifts a pair of circus bells.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Lift'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f7dfad l c h);color:#152f2d;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:400 clamp(2.8rem,divINGvw,12rem)/.93 'Instrument Serif',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#152f2d;color:#f7dfad;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:rotate(13deg) scale(.79)}
 .active .arm{transform:rotate(91deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.33s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-5deg}to{rotate:5deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.83vw,15dvh)}
 main{justify-items:center;padding-block:3dvh;text-align:center}footer{flex-direction:row;align-items:center}p{max-width:none}svg{width:62dvh}h1{font-size:10dvh;font-style:italic}
 }
 
</style>
