<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　25</small><h1>Rosette</h1></header>
<figure>
 <svg role="img" aria-label="A draft for a radial screen." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#96524d"/><stop offset=".63" stop-color="#f75d38"/><stop offset="1" stop-color="#96524d"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#96524d"/><stop offset="1" stop-color="#b1dabd"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(16) as _, i (i)}<g transform={"rotate(" + i * 22.5 + " 300 300)"}><circle cx="300" cy="76" r="26" fill="#fbc77c"/>
    <circle cx="300" cy="126" r="14" fill="#96524d"/></g>{/each}<g class="part"><g class="axle" style="transform-origin:300px 300px">{#each Array(10) as _, i (i)}<g transform={"rotate(" + i * 36.0 + " 300 300)"}><path d="M300 290Q170 102 323 172Q401 198 300 290" fill="#b1dabd"/>
    <circle cx="300" cy="121" r="11" fill="#f75d38"/></g>{/each}</g></g><circle cx="300" cy="300" r="63" fill="#203239"/>
    <circle cx="300" cy="300" r="35" fill="#f75d38"/></g>
 </svg>
</figure>
<footer><p>A draft for a radial screen.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #203239 l c h);color:#fbc77c;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,14.86vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fbc77c;color:#203239;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.17)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{align-content:center;gap:4dvh}figure{position:absolute;right:1%;top:8dvh}svg{width:min(57vw,84dvh)}footer{align-items:start;flex-direction:column}h1{font-size:min(12dvh,7.71vw)}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
