<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Petal atlas　/　21</small><h1>Peony</h1></div>
<figure>
 <svg role="img" aria-label="Soft lobes fold over the buds." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#e05780"/><stop offset=".63" stop-color="#f98a9f"/><stop offset="1" stop-color="#e05780"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#e05780"/><stop offset="1" stop-color="#ffc681"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(9) as _, i (i)}<g transform={"rotate(" + i * 40.0 + " 300 300)"}><g class="part"><path d="M300 311Q62 151 217 112Q247 47 279 84C308 15 474 97 300 311Z" fill="url(#tone)" stroke="#efd6dc" stroke-width="1.6"/></g></g>{/each}<g transform="translate(300 300) scale(0.69) translate(-300 -300)">{#each Array(10) as _, i (i)}<g transform={"rotate(" + i * 36.0 + " 300 300)"}><g class="still"><path d="M300 311Q62 151 217 112Q247 47 279 84C308 15 474 97 300 311Z" fill="url(#wash)" stroke="#efd6dc" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#55283a" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.45) translate(-300 -300)">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 300 300)"}><g class="still"><path d="M300 311Q62 151 217 112Q247 47 279 84C308 15 474 97 300 311Z" fill="#e05780" stroke="#efd6dc" stroke-width="1.6"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.51) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#55283a"/>
    <circle cx="300" cy="300" r="46" fill="#ffc681"/>{#each Array(18) as _, i (i)}<g transform={"rotate(" + i * 20.0 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#e05780"/>
    <circle cx="294" cy="269" r="4" fill="#efd6dc"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#55283a"/></g></g></g>
 </svg>
</figure>
<footer><p>Soft lobes fold over the buds.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #efd6dc l c h);color:#55283a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#55283a;color:#efd6dc;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,10.8vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
