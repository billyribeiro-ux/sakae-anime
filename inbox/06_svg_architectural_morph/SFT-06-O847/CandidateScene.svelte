<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　22</small><h1>Probe</h1></header>
<article>
 <svg role="img" aria-label="A rotating telescope mirror." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#136792"/><stop offset=".63" stop-color="#7ad9ce"/><stop offset="1" stop-color="#136792"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#136792"/><stop offset="1" stop-color="#f3ae5e"/></linearGradient>
 </defs>
 <g class="drift"><path d="M154 512L300 322L446 512H404L300 383L188 512" fill="#c7d7f4"/>
    <circle cx="300" cy="300" r="96" fill="#136792"/><g class="part"><g class="axle" style="transform-origin:300px 300px"><path d="M192 232L452 212L483 358L150 352" fill="#c7d7f4"/>
    <path d="M461 215L510 196L549 348L491 368" fill="#7ad9ce"/>
    <path d="M105 257H207V347H105" fill="#136792"/></g></g><circle cx="300" cy="300" r="30" fill="#f3ae5e"/></g>
 </svg>
</article>
<aside><p>A rotating telescope mirror.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #172735 l c h);color:#c7d7f4;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#c7d7f4;color:#172735;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(-10deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:10.8vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
