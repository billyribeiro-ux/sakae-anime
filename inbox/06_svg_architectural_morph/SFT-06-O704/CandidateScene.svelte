<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　04</small><h1>Nougat</h1></header>
<article>
 <svg role="img" aria-label="Toasted almonds set into a slab." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e8c295"/><stop offset=".63" stop-color="#975632"/><stop offset="1" stop-color="#e8c295"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e8c295"/><stop offset="1" stop-color="#6f8c48"/></linearGradient>
 </defs>
 <g class="drift"><path d="M62 227L360 127L548 281L533 416L238 513L64 377" fill="#e8c295"/>
    <path d="M237 390L65 227L353 134L542 274" fill="#fff2cf"/>
    <path d="M231 392L240 502L70 374L65 243" fill="#975632"/><g class="part"><path d="M155 135L295 108L387 187L383 242L255 302L146 215" fill="#fff2cf"/>
    <path d="M247 230L147 155L285 114L384 187" fill="#e8c295"/>
    <ellipse cx="295" cy="181" rx="41" ry="16" fill="#975632"/>
    <ellipse cx="218" cy="169" rx="12" ry="22" fill="#6f8c48"/>
    <ellipse cx="154" cy="293" rx="23" ry="9" fill="#6f8c48"/>
    <ellipse cx="389" cy="315" rx="27" ry="14" fill="#975632"/>
    <ellipse cx="326" cy="461" rx="14" ry="22" fill="#975632"/></g></g>
 </svg>
</article>
<aside><p>Toasted almonds set into a slab.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #4c291c l c h);color:#fff2cf;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fff2cf;color:#4c291c;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translate(-58px,-53px) scale(.85)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}header{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
