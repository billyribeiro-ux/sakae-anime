<script lang="ts">
  import '@fontsource-variable/fraunces';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　14</span><h1>Maru</h1></div>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A round owl whistles from the rafters.">
 <path d="M63 122Q239 11 477 91L509 419L293 574L39 449Z" fill="#49725c"/>
 <path d="M40 557L54 339L23 358L63 201L119 361L87 332L144 546ZM465 531L512 265L483 308L517 129L580 318L542 294L588 563Z" fill="#deab44"/>
 {#each [88,295,469,539] as j (j)}<path transform={'translate('+j+' 64)'} d="M0 -29L7 -6L23 0L4 5L0 24L-7 6L-21 0L-5 -8Z" fill="#f5dac1"/>{/each}
 <g class="star">
 <ellipse cx="283" cy="310" rx="169" ry="205" fill="#133734"/>
    <path d="M193 474H256L230 537ZM314 474H375L349 537Z" fill="#f37562"/>
    <path d="M29 510H571V534H29Z" fill="#f5dac1"/><g class="arm" style="transform-origin:155px 267px"><path d="M148 251Q10 297 43 490Q135 449 192 272Z" fill="#448a75"/></g><g class="sway" style="transform-origin:290px 315px"><path d="M115 277L83 57L257 140L461 59L440 288Z" fill="#133734"/>
    <circle cx="204" cy="231" r="89" fill="#f5dac1"/>
    <circle cx="376" cy="231" r="89" fill="#f5dac1"/>
    <circle cx="204" cy="231" r="61" fill="#e5ac33"/>
    <circle cx="376" cy="231" r="61" fill="#e5ac33"/>
    <circle cx="219" cy="233" r="40" fill="#133734"/>
    <circle cx="360" cy="233" r="40" fill="#133734"/>
    <circle cx="231" cy="219" r="10" fill="#f5dac1"/>
    <circle cx="370" cy="219" r="10" fill="#f5dac1"/>
    <path d="M256 303H318L287 371Z" fill="#f37562"/></g>
 </g>
 
 </svg>
 </section>
 <footer><p>A round owl whistles from the rafters.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Hoot'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #133734 l c h);color:#f5dac1;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,divINGvw,12rem)/.93 'Fraunces Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#f5dac1;color:#133734;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.12) translateX(23px)}
 .active .arm{transform:rotate(-32deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.33s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-12deg}to{rotate:12deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{grid-template-columns:57% 43%;align-content:center}div{order:1;align-self:end}section{grid-column:1;grid-row:span 2}svg{width:min(53vw,86dvh)}footer{order:2}h1{font-style:italic}
 }
 
</style>
