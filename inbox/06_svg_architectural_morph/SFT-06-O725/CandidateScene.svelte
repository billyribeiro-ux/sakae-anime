<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>The pantry　/　25</small><h1>Pair</h1></header>
<figure>
 <svg role="img" aria-label="Two pears ripen side by side." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e1b037"/><stop offset=".63" stop-color="#83a748"/><stop offset="1" stop-color="#e1b037"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e1b037"/><stop offset="1" stop-color="#fae882"/></linearGradient>
 </defs>
 <g class="drift"><path d="M229 136Q-75 532 169 539Q488 574 229 136" fill="#e1b037"/>
    <path fill="none" d="M229 149L264 45" stroke="#22402e" stroke-width="9"/>
    <path d="M253 104Q150 85 139 24Q226 22 253 104" fill="#22402e"/><g class="part"><path d="M411 122C374 263 256 290 330 434Q537 566 536 343L411 122" fill="#83a748"/>
    <path fill="none" d="M411 132L382 63" stroke="#22402e" stroke-width="9"/>
    <path d="M459 309L497 343L502 293" fill="#fae882"/></g></g>
 </svg>
</figure>
<footer><p>Two pears ripen side by side.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f3deb9 l c h);color:#22402e;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#22402e;color:#f3deb9;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-96px) rotate(5deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,12vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) scale(.972)}to{transform:rotate(8deg) scale(1.03)}}
 }
</style>
