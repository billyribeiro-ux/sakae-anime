<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Petal atlas　/　11</small><h1>Nigella</h1></section>
<figure>
 <svg role="img" aria-label="Fine hooks curl at the tips." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#4985a0"/><stop offset=".63" stop-color="#94c2ea"/><stop offset="1" stop-color="#4985a0"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#4985a0"/><stop offset="1" stop-color="#fef3c5"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(7) as _, i (i)}<g transform={"rotate(" + i * 51.4286 + " 300 300)"}><g class="part"><path d="M300 311C176 188 159 0 337 90Q301 36 259 38Q481 51 317 229Z" fill="url(#tone)" stroke="#e1ebdf" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#0c2747" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}{#each Array(17) as _, i (i)}<g transform={"rotate(" + i * 21.1765 + " 300 300)"}><path fill="none" d="M300 288Q313 98 210 69" stroke="#0c2747" stroke-width="3"/>
    <circle cx="210" cy="69" r="8" fill="#fef3c5"/></g>{/each}<g transform="translate(300 300) scale(1) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#0c2747"/>
    <circle cx="300" cy="300" r="46" fill="#fef3c5"/>{#each Array(15) as _, i (i)}<g transform={"rotate(" + i * 24.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#4985a0"/>
    <circle cx="294" cy="269" r="4" fill="#e1ebdf"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#0c2747"/></g></g></g>
 </svg>
</figure>
<footer><p>Fine hooks curl at the tips.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e1ebdf l c h);color:#0c2747;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,14.86vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#0c2747;color:#e1ebdf;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,7.71vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) scale(.972)}to{transform:rotate(3deg) scale(1.03)}}
 }
</style>
