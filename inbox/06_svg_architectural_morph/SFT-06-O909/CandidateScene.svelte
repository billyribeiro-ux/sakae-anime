<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　09</span><h1>Kiki</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A black kitten plays with a suspended fish.">
 <path d="M46 13H555V519H46Z" fill="#f8a586"/>
 <path d="M75 47H522V482H75Z" fill="#ffdfbc"/>
 <path d="M306 7V514M24 249H579M12 528H585" stroke="#d77e5e" stroke-width="19"/>
 <circle cx="122" cy="101" r="42" fill="#e76640"/>
 <g class="star">
 <ellipse cx="230" cy="410" rx="105" ry="116" fill="#4a1740"/>
    <path d="M147 491H346V538H117Z" fill="#4a1740"/>
    <ellipse cx="226" cy="418" rx="62" ry="71" fill="#932f58"/><g class="sway" style="transform-origin:221px 306px"><path d="M84 261L90 86L188 169H252L366 84L344 279Q218 438 84 261Z" fill="#4a1740"/>
    <circle cx="159" cy="235" r="42" fill="#ffea82"/>
    <circle cx="273" cy="235" r="42" fill="#ffea82"/>
    <ellipse cx="170" cy="232" rx="12" ry="29" fill="#4a1740"/>
    <ellipse cx="286" cy="232" rx="12" ry="29" fill="#4a1740"/>
    <path d="M202 278H238L220 292Z" fill="#ff724d"/></g><g class="arm" style="transform-origin:264px 394px"><path d="M241 378L389 311L406 339L272 437Z" fill="#4a1740"/>
    <circle cx="392" cy="322" r="32" fill="#4a1740"/>
    <circle cx="396" cy="308" r="13" fill="#ff724d"/></g><g class="sway" style="transform-origin:455px 12px"><path d="M452 0H456V206H452Z" fill="#4a1740"/>
    <path d="M370 210Q415 137 490 183L552 137V262L491 225Q418 278 370 210" fill="#ff724d"/>
    <circle cx="408" cy="206" r="10" fill="#4a1740"/></g>
 </g>
 
 </svg>
 </article>
 <footer><p>A black kitten plays with a suspended fish.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Pounce'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #4a1740 l c h);color:#ffd3de;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,headerINGvw,12rem)/.93 'Plus Jakarta Sans Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#ffd3de;color:#4a1740;min-height:48px;padding:0 1.6rem;border:0;border-radius:5px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.12) translateX(23px)}
 .active .arm{transform:rotate(-32deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.56s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-7deg}to{rotate:7deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{grid-template-columns:57% 43%;align-content:center}header{order:1;align-self:end}article{grid-column:1;grid-row:span 2}svg{width:min(53vw,86dvh)}footer{order:2}h1{font-style:italic}
 }
 
</style>
