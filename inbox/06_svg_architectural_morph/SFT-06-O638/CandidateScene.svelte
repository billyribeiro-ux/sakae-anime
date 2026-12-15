<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Intertidal　/　13</small><h1>Ray</h1></header>
<figure>
 <svg role="img" aria-label="A sunfish drifts sideways." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#86b9c7"/><stop offset=".63" stop-color="#4072a3"/><stop offset="1" stop-color="#86b9c7"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#86b9c7"/><stop offset="1" stop-color="#df7b4e"/></linearGradient>
 </defs>
 {#each Array(14) as _, i (i)}<circle fill="none" stroke="#4072a3" stroke-width="3" cx={300+248*Math.cos(i*2.4)} cy={300+255*Math.sin(i*2.4)} r={5+i%6*4}/>{/each}<g class="drift"><path d="M316 237L362 32L445 251" fill="#4072a3"/>
    <path d="M333 435L351 580L418 365" fill="#4072a3"/>
    <ellipse cx="301" cy="311" rx="197" ry="169" fill="#86b9c7"/>
    <ellipse cx="436" cy="306" rx="71" ry="131" fill="#4072a3"/>
    <circle cx="201" cy="261" r="32" fill="#f6dfa9"/>
    <circle cx="191" cy="264" r="17" fill="#182948"/>
    <path d="M128 303L147 332L99 338" fill="#182948"/><g class="part"><path d="M297 327Q403 203 411 317Q397 401 297 327" fill="#df7b4e"/>
    <ellipse cx="253" cy="425" rx="34" ry="14" fill="#4072a3"/>
    <circle cx="306" cy="212" r="21" fill="#4072a3"/></g></g>
 </svg>
</figure>
<footer><p>A sunfish drifts sideways.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #182948 l c h);color:#f6dfa9;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f6dfa9;color:#182948;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:rotate(23deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,12vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) scale(.972)}to{transform:rotate(5deg) scale(1.03)}}
 }
</style>
