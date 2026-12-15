<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　19</small><h1>Starwort</h1></header>
<figure>
 <svg role="img" aria-label="Split tips flutter like tiny forks." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e7ede5"/><stop offset=".63" stop-color="#fffffd"/><stop offset="1" stop-color="#e7ede5"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e7ede5"/><stop offset="1" stop-color="#f3a835"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(10) as _, i (i)}<g transform={"rotate(" + i * 36.0 + " 300 300)"}><g class="part"><path d="M300 311Q213 22 273 48L287 109L335 31Q421 68 300 311Z" fill="#fffffd" stroke="#364d64" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#fdeea5" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}{#each Array(17) as _, i (i)}<g transform={"rotate(" + i * 21.1765 + " 300 300)"}><path fill="none" d="M300 288Q313 98 210 69" stroke="#fdeea5" stroke-width="3"/>
    <circle cx="210" cy="69" r="8" fill="#f3a835"/></g>{/each}<g transform="translate(300 300) scale(1.13) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#fdeea5"/>
    <circle cx="300" cy="300" r="46" fill="#f3a835"/>{#each Array(16) as _, i (i)}<g transform={"rotate(" + i * 22.5 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#e7ede5"/>
    <circle cx="294" cy="269" r="4" fill="#364d64"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#fdeea5"/></g></g></g>
 </svg>
</figure>
<footer><p>Split tips flutter like tiny forks.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #364d64 l c h);color:#fdeea5;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,13.0vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fdeea5;color:#364d64;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,6.75vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) scale(.972)}to{transform:rotate(2deg) scale(1.03)}}
 }
</style>
