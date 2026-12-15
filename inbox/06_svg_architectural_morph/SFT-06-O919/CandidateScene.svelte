<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　19</span><h1>Pip</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A tiny mouse conducts the orchestra.">
 <path d="M0 20H545V564H0Z" fill="#edb998"/>
 <path d="M54 38H511V542H54Z" fill="#e3f5b3"/>
 <path d="M34 25Q164 312 17 413V538L29 447L114 546L89 51Q313 169 538 48L551 25Z" fill="#398b81"/>
 <path d="M94 529H543M94 503H504M95 478H504" stroke="#c57f6e" stroke-width="6"/>
 <g class="star">
 <ellipse cx="296" cy="401" rx="103" ry="155" fill="#123846"/>
    <path d="M231 312L295 338L356 309V391L290 343L239 391Z" fill="#ff724d"/>
    <path fill="none" d="M230 442Q149 376 76 470Q54 509 113 548" stroke="#123846" stroke-width="8"/><g class="sway" style="transform-origin:285px 335px"><circle cx="177" cy="163" r="101" fill="#123846"/>
    <circle cx="387" cy="165" r="101" fill="#123846"/>
    <circle cx="177" cy="163" r="77" fill="#ff724d"/>
    <circle cx="387" cy="165" r="77" fill="#ff724d"/>
    <circle cx="287" cy="242" r="119" fill="#123846"/>
    <circle cx="262" cy="222" r="9" fill="#ffd3de"/>
    <circle cx="341" cy="228" r="9" fill="#ffd3de"/>
    <circle cx="307" cy="283" r="22" fill="#ff724d"/></g><g class="arm" style="transform-origin:356px 419px"><path d="M344 408L479 296L492 319L365 444Z" fill="#123846"/>
    <circle cx="475" cy="308" r="36" fill="#123846"/>
    <path d="M475 290L548 87L558 88L488 308Z" fill="#123846"/></g>
 </g>
 
 </svg>
 </figure>
 <footer><p>A tiny mouse conducts the orchestra.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Conduct'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #123846 l c h);color:#ffd3de;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,headerINGvw,12rem)/.93 'Plus Jakarta Sans Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#ffd3de;color:#123846;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.12) translateX(23px)}
 .active .arm{transform:rotate(-32deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.1s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-9deg}to{rotate:9deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{grid-template-columns:57% 43%;align-content:center}header{order:1;align-self:end}figure{grid-column:1;grid-row:span 2}svg{width:min(53vw,86dvh)}footer{order:2}h1{font-style:italic}
 }
 
</style>
