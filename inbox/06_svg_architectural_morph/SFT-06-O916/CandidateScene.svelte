<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　16</span><h1>Cobbler</h1></div>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A racing snail in a top hat.">
 <path d="M0 500H600V526H0Z" fill="#f4ac3a"/>
 <g class="star">
 <path d="M61 484Q284 413 368 420L424 261L514 304Q487 532 61 484" fill="#fff0b9"/>
    <circle cx="226" cy="316" r="162" fill="#191429"/><g class="spin" style="transform-origin:227px 318px">{#each Array(7) as _, i (i)}<g transform={"rotate(" + i * 51.4286 + " 227 318)"}><path d="M236 327Q78 251 182 192L227 333" fill="#6d2436"/></g>{/each}</g><g class="sway" style="transform-origin:456px 341px"><circle cx="480" cy="270" r="71" fill="#fff0b9"/>
    <path d="M413 234L425 108H526V226Z" fill="#fff0b9"/>
    <path d="M393 196H556V217H393Z" fill="#191429"/>
    <circle cx="501" cy="253" r="10" fill="#191429"/>
    <circle cx="526" cy="283" r="12" fill="#6d2436"/></g><g class="arm" style="transform-origin:437px 356px"><path d="M433 347L361 265V411L437 373L497 431L524 307Z" fill="#191429"/></g>
 </g>
 
 </svg>
 </figure>
 <aside><p>A racing snail in a top hat.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Race'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #e84330 l c h);color:#fff0b9;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,divINGvw,12rem)/.93 'Bricolage Grotesque Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#fff0b9;color:#e84330;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:scale(1.16) rotate(-9deg)}
 .active .arm{transform:rotate(45deg)}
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
 h1{font-size:min(6.71vw,15dvh)}
 main{align-content:center;gap:2.4rem}figure{position:absolute;right:2vw;top:50%;translate:0 -50%}svg{width:min(56vw,91dvh)}
 }
 
</style>
