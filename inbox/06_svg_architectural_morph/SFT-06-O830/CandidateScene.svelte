<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　05</small><h1>Optic</h1></section>
<figure>
 <svg role="img" aria-label="A camera aperture test." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#3777df"/><stop offset=".63" stop-color="#f25e4f"/><stop offset="1" stop-color="#3777df"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#3777df"/><stop offset="1" stop-color="#f6c680"/></linearGradient>
 </defs>
 <g class="drift"><path d="M23 171H577V479H23" fill="#cce1fc"/>
    <path d="M275 112H429V176H275" fill="#cce1fc"/>
    <path d="M102 208H498V443H102" fill="#3777df"/>
    <circle cx="299" cy="318" r="156" fill="#102341"/><g class="part"><g class="axle" style="transform-origin:299px 318px">{#each Array(8) as _, i (i)}<g transform={"rotate(" + i * 45.0 + " 299 318)"}><path d="M298 171L399 275L293 257L241 308Z" fill="#cce1fc"/></g>{/each}</g></g><circle cx="93" cy="214" r="16" fill="#f25e4f"/>
    <circle cx="300" cy="318" r="49" fill="#3777df"/>
    <circle cx="300" cy="318" r="38" fill="#102341"/></g>
 </svg>
</figure>
<footer><p>A camera aperture test.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #102341 l c h);color:#cce1fc;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#cce1fc;color:#102341;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.17)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,10.8vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
