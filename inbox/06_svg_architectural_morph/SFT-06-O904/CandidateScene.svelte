<script lang="ts">
  import '@fontsource-variable/fraunces';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　04</span><h1>Gilda</h1></div>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="An opera singer sends a note into the rafters.">
 {#each Array(24) as _, i (i)}<g transform={"rotate(" + i * 15.0 + " 300 300)"}><path d="M300 20L319 276H284Z" fill="#448a75"/></g>{/each}
 <g class="star">
 <path d="M113 521L274 232H349L483 521Z" fill="#f37562"/>
    <path d="M233 521L301 264L358 521Z" fill="#133734"/>
    <circle cx="297" cy="362" r="14" fill="#f5dac1"/>
    <circle cx="297" cy="413" r="11" fill="#f5dac1"/><g class="arm" style="transform-origin:250px 292px"><path d="M243 313L99 218L120 184L276 279Z" fill="#f5dac1"/>
    <circle cx="105" cy="197" r="36" fill="#f5dac1"/>
    <path d="M113 185L57 123L79 112L132 177Z" fill="#133734"/></g><g class="sway" style="transform-origin:301px 274px"><circle cx="308" cy="176" r="143" fill="#448a75"/>
    <circle cx="308" cy="193" r="97" fill="#f5dac1"/>
    <ellipse cx="299" cy="245" rx="24" ry="35" fill="#133734"/>
    <path d="M243 183Q259 153 286 185L252 177ZM328 184Q350 157 374 182L349 174Z" fill="#133734"/>
    <circle cx="235" cy="213" r="15" fill="#f37562"/>
    <circle cx="382" cy="211" r="15" fill="#f37562"/>
    <path d="M224 118L199 33L278 81L319 12L345 87L429 51L387 125Z" fill="#e5ac33"/></g><g class="spin" style="transform-origin:486px 125px"><circle cx="480" cy="131" r="23" fill="#f5dac1"/>
    <path d="M499 138V44L566 72L504 71V138Z" fill="#f5dac1"/></g>
 </g>
 
 </svg>
 </figure>
 <aside><p>An opera singer sends a note into the rafters.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Sing'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #133734 l c h);color:#f5dac1;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,divINGvw,12rem)/.93 'Fraunces Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#f5dac1;color:#133734;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.12) translateX(23px)}
 .active .arm{transform:rotate(-32deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .spin{animation:roll 12s linear infinite}
 .sway,.arm{animation:dance 1.79s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 .active .spin{animation-direction:reverse}
 @keyframes dance{from{rotate:-5deg}to{rotate:5deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(9.4vw,15dvh)}
 main{grid-template-columns:57% 43%;align-content:center}div{order:1;align-self:end}figure{grid-column:1;grid-row:span 2}svg{width:min(53vw,86dvh)}aside{order:2}h1{font-style:italic}
 }
 
</style>
