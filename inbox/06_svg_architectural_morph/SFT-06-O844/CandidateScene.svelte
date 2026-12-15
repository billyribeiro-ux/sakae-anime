<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　19</small><h1>Antenna</h1></header>
<figure>
 <svg role="img" aria-label="A rotating receiver array." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#a79ce3"/><stop offset=".63" stop-color="#f976aa"/><stop offset="1" stop-color="#a79ce3"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#a79ce3"/><stop offset="1" stop-color="#f0f8ca"/></linearGradient>
 </defs>
 <g class="drift"><path d="M191 506L300 287L411 506" fill="#e1d6f5"/>
    <path d="M164 512H437V535H164" fill="#17193e"/>
    <circle cx="300" cy="265" r="58" fill="#f0f8ca"/><g class="part"><g class="axle" style="transform-origin:300px 265px"><path d="M283 265L303 57L329 265" fill="#a79ce3"/>
    <path d="M157 128Q300 305 443 128Q300 401 157 128" fill="#e1d6f5"/>
    <circle cx="303" cy="57" r="18" fill="#f976aa"/></g></g></g>
 </svg>
</figure>
<footer><p>A rotating receiver array.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #17193e l c h);color:#e1d6f5;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,14.86vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#e1d6f5;color:#17193e;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateX(37px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,7.71vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
