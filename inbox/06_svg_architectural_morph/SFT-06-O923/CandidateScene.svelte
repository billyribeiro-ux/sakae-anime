<script lang="ts">
  import '@fontsource-variable/newsreader';
 let active=$state(false);
</script>
<main class={{active}}>
 <header><span>Puppet theatre　/　23</span><h1>Lola</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A seal balances a spinning ball.">
 <circle cx="283" cy="321" r="221" fill="#ffc959"/>
    <path d="M0 543H600V569H0Z" fill="#685f98"/>
 <g class="star">
 <path d="M100 490Q202 504 343 279L386 273Q401 494 276 521L42 550Z" fill="#17263e"/>
    <path d="M320 427L389 507L369 390Z" fill="#685f98"/><g class="sway" style="transform-origin:354px 278px"><circle cx="357" cy="276" r="62" fill="#17263e"/>
    <path d="M343 304L415 212L433 228L401 316Z" fill="#17263e"/>
    <circle cx="331" cy="269" r="8" fill="#d5e6ec"/></g><g class="arm" style="transform-origin:412px 227px"><g class="spin" style="transform-origin:411px 126px">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 411 126)"}><path d="M411 129L351 68Q388 26 413 35L411 129Z" fill="#f04b37"/></g>{/each}</g><circle cx="411" cy="124" r="18" fill="#17263e"/></g>
 </g>
 
 </svg>
 </section>
 <aside><p>A seal balances a spinning ball.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Toss'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #d5e6ec l c h);color:#17263e;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,headerINGvw,12rem)/.93 'Newsreader Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#17263e;color:#d5e6ec;min-height:48px;padding:0 1.6rem;border:0;border-radius:50px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:rotate(13deg) scale(.79)}
 .active .arm{transform:rotate(91deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .spin{animation:roll 13s linear infinite}
 .sway,.arm{animation:dance 2.02s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 .active .spin{animation-direction:reverse}
 @keyframes dance{from{rotate:-9deg}to{rotate:9deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{justify-items:center;padding-block:3dvh;text-align:center}aside{flex-direction:row;align-items:center}p{max-width:none}svg{width:62dvh}h1{font-size:10dvh;font-style:italic}
 }
 
</style>
