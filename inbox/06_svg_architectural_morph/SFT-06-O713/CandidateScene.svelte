<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　13</small><h1>Apple</h1></header>
<figure>
 <svg role="img" aria-label="A slice and a seed." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f03920"/><stop offset=".63" stop-color="#b51630"/><stop offset="1" stop-color="#f03920"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f03920"/><stop offset="1" stop-color="#fff4d0"/></linearGradient>
 </defs>
 <g class="drift"><path d="M287 176Q511 53 512 291Q482 568 306 507Q161 574 88 337Q16 72 287 176" fill="#f03920"/>
    <path d="M286 203L262 43L287 36L309 199" fill="#143724"/>
    <path d="M290 132Q348 27 463 72Q437 144 290 132" fill="#143724"/><g class="part"><path d="M373 307L147 492Q424 657 557 364" fill="#b51630"/>
    <path d="M373 324L176 486Q428 605 546 372" fill="#fff4d0"/>
    <ellipse cx="356" cy="385" rx="9" ry="21" fill="#143724"/></g></g>
 </svg>
</figure>
<footer><p>A slice and a seed.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e1cbb5 l c h);color:#143724;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#143724;color:#e1cbb5;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-96px) rotate(5deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,10.8vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
