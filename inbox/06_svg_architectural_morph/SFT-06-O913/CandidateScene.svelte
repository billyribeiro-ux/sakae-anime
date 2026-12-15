<script lang="ts">
  import '@fontsource-variable/newsreader';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　13</span><h1>Flamingo</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A dancer in pink balances on one leg.">
 <circle cx="247" cy="210" r="162" fill="#ffc959"/>
    <path d="M61 558Q189 521 436 549L570 563Z" fill="#685f98"/>
 <g class="star">
 <path fill="none" d="M271 324V528H344M271 327L439 428L275 489" stroke="#17263e" stroke-width="9"/>
    <path d="M58 265Q161 195 271 249L381 300Q273 425 58 265" fill="#f04b37"/>
    <path d="M134 255Q201 233 291 287Q224 326 134 255" fill="#d5e6ec"/><g class="sway" style="transform-origin:355px 307px"><path fill="none" d="M347 316Q456 330 391 202Q345 97 455 109" stroke="#f04b37" stroke-width="9"/>
    <circle cx="459" cy="126" r="51" fill="#f04b37"/>
    <path d="M507 121L579 146L528 190L491 156Z" fill="#17263e"/>
    <circle cx="467" cy="116" r="9" fill="#17263e"/></g><g class="arm" style="transform-origin:269px 282px"><path d="M294 266L92 149Q86 304 294 299" fill="#685f98"/></g>
 </g>
 
 </svg>
 </figure>
 <footer><p>A dancer in pink balances on one leg.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Bow'}</button></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #d5e6ec l c h);color:#17263e;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,headerINGvw,12rem)/.93 'Newsreader Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 footer{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#17263e;color:#d5e6ec;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:rotate(13deg) scale(.79)}
 .active .arm{transform:rotate(91deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.1s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-7deg}to{rotate:7deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(5.88vw,15dvh)}
 main{justify-items:center;padding-block:3dvh;text-align:center}footer{flex-direction:row;align-items:center}p{max-width:none}svg{width:62dvh}h1{font-size:10dvh;font-style:italic}
 }
 
</style>
