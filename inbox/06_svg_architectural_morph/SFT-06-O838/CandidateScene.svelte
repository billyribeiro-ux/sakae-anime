<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　13</small><h1>Rotor</h1></header>
<figure>
 <svg role="img" aria-label="A low-speed desk fan." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f7d7bd"/><stop offset=".63" stop-color="#c44b2e"/><stop offset="1" stop-color="#f7d7bd"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f7d7bd"/><stop offset="1" stop-color="#196470"/></linearGradient>
 </defs>
 <g class="drift"><path d="M247 298L201 531H391L351 298" fill="#362542"/>
    <ellipse cx="302" cy="529" rx="161" ry="33" fill="#362542"/>
    <circle cx="300" cy="232" r="221" fill="#f7d7bd"/><g class="part"><g class="axle" style="transform-origin:300px 232px">{#each Array(3) as _, i (i)}<g transform={"rotate(" + i * 120.0 + " 300 232)"}><path d="M300 232Q68 166 245 54Q404 63 300 232" fill="#362542"/></g>{/each}</g></g>{#each Array(18) as _, i (i)}<g transform={"rotate(" + i * 20.0 + " 300 232)"}><path fill="none" d="M299 232L307 19" stroke="#362542" stroke-width="3"/></g>{/each}<circle cx="300" cy="232" r="41" fill="#c44b2e"/></g>
 </svg>
</figure>
<footer><p>A low-speed desk fan.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e48283 l c h);color:#362542;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#362542;color:#e48283;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.8)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,10.8vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
