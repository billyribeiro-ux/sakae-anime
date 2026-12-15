<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　18</span><h1>Rook</h1></div>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A raven guards the crown.">
 
 <g class="star">
 <path d="M208 510L279 332L102 211Q245 113 384 239L422 472Z" fill="#152f2d"/>
    <path d="M221 444L50 550L300 501Z" fill="#152f2d"/>
    <path d="M321 473H343V553H414V563H321Z" fill="#e56841"/><g class="sway" style="transform-origin:321px 252px"><circle cx="355" cy="201" r="98" fill="#152f2d"/>
    <path d="M429 147L583 226L420 235Z" fill="#e56841"/>
    <circle cx="374" cy="174" r="25" fill="#fff4e4"/>
    <circle cx="389" cy="172" r="10" fill="#152f2d"/>
    <path d="M251 151L203 62L292 90L301 11L358 73L411 38L398 114Z" fill="#e56841"/></g><g class="arm" style="transform-origin:279px 280px"><path d="M322 263Q104 198 35 391Q228 444 322 263" fill="#367c72"/>
    <path d="M80 361L248 295L171 352Z" fill="#fff4e4"/></g>
 </g>
 
 </svg>
 </article>
 <aside><p>A raven guards the crown.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Take flight'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f7dfad l c h);color:#152f2d;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:400 clamp(2.8rem,divINGvw,12rem)/.93 'Instrument Serif',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#152f2d;color:#f7dfad;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:rotate(13deg) scale(.79)}
 .active .arm{transform:rotate(91deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 2.25s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-12deg}to{rotate:12deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{justify-items:center;padding-block:3dvh;text-align:center}aside{flex-direction:row;align-items:center}p{max-width:none}svg{width:62dvh}h1{font-size:10dvh;font-style:italic}
 }
 
</style>
