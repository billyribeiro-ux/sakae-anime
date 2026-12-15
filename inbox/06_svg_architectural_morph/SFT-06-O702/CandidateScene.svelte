<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>The pantry　/　02</small><h1>Fig</h1></section>
<article>
 <svg role="img" aria-label="A pair of figs split at the stem." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#c44942"/><stop offset=".63" stop-color="#cfa16f"/><stop offset="1" stop-color="#c44942"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#c44942"/><stop offset="1" stop-color="#f7cf92"/></linearGradient>
 </defs>
 <g class="drift"><path d="M49 366Q223 153 208 72Q518 515 221 526Q38 544 49 366" fill="#4b213d"/>
    <path d="M194 113Q184 250 103 340Q89 490 251 473Q416 400 194 113" fill="#e8d7ba"/>
    <path d="M250 309L294 406L247 443L152 408" fill="#c44942"/><g class="part"><path d="M285 359Q427 198 417 81Q480 237 548 328Q611 482 427 491Q256 494 285 359" fill="#4b213d"/>
    <path d="M428 169Q249 435 416 451Q612 476 428 169" fill="#cfa16f"/>
    <path d="M428 224Q300 409 418 439Q552 445 428 224" fill="#c44942"/><g transform="translate(426 364) scale(0.52) translate(-300 -300)">{#each Array(20) as _, i (i)}<g transform={"rotate(" + i * 18.0 + " 300 300)"}><ellipse cx="300" cy="194" rx="9" ry="21" fill="#f7cf92"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>A pair of figs split at the stem.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e8d7ba l c h);color:#4b213d;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#4b213d;color:#e8d7ba;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(46px,-63px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) scale(.972)}to{transform:rotate(3deg) scale(1.03)}}
 }
</style>
