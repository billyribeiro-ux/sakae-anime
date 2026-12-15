<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Petal atlas　/　13</small><h1>Zinnia</h1></header>
<figure>
 <svg role="img" aria-label="Flat scales overlap around a honey eye." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#fbb128"/><stop offset=".63" stop-color="#e48e2a"/><stop offset="1" stop-color="#fbb128"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#fbb128"/><stop offset="1" stop-color="#853524"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(12) as _, i (i)}<g transform={"rotate(" + i * 30.0 + " 300 300)"}><g class="part"><path d="M300 311L243 72Q296 19 341 68L363 113L327 271Z" fill="url(#wash)" stroke="#59292d" stroke-width="1.6"/></g></g>{/each}<g transform="translate(300 300) scale(0.69) translate(-300 -300)">{#each Array(13) as _, i (i)}<g transform={"rotate(" + i * 27.6923 + " 300 300)"}><g class="still"><path d="M300 311L243 72Q296 19 341 68L363 113L327 271Z" fill="url(#wash)" stroke="#59292d" stroke-width="1.6"/><path d="M300 271Q295 163 300 104" stroke="#fae4d3" fill="none" opacity=".36" stroke-width="2"/></g></g>{/each}</g><g transform="translate(300 300) scale(0.45) translate(-300 -300)">{#each Array(11) as _, i (i)}<g transform={"rotate(" + i * 32.7273 + " 300 300)"}><g class="still"><path d="M300 311L243 72Q296 19 341 68L363 113L327 271Z" fill="#fbb128" stroke="#59292d" stroke-width="1.6"/></g></g>{/each}</g><g transform="translate(300 300) scale(1.13) translate(-300 -300)"><g class="still"><circle cx="300" cy="300" r="59" fill="#fae4d3"/>
    <circle cx="300" cy="300" r="46" fill="#853524"/>{#each Array(17) as _, i (i)}<g transform={"rotate(" + i * 21.1765 + " 300 300)"}><ellipse cx="300" cy="244" rx="5" ry="17" fill="#fbb128"/>
    <circle cx="294" cy="269" r="4" fill="#59292d"/></g>{/each}<circle cx="300" cy="300" r="19" fill="#fae4d3"/></g></g></g>
 </svg>
</figure>
<footer><p>Flat scales overlap around a honey eye.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close bloom':'Open bloom'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #59292d l c h);color:#fae4d3;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fae4d3;color:#59292d;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift,.still{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.57) translateY(-118px)}
 .open .still{transform:scale(1.34)}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,9.0vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part,.still{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
