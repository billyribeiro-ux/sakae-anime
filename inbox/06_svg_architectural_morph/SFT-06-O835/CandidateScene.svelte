<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　10</small><h1>Zenith</h1></header>
<article>
 <svg role="img" aria-label="A small planetarium." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#67529e"/><stop offset=".63" stop-color="#f6a56d"/><stop offset="1" stop-color="#67529e"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#67529e"/><stop offset="1" stop-color="#76f6cc"/></linearGradient>
 </defs>
 <path fill="#67529e" d="M48 512V272a252 252 0 1 1 504 0v240z"/>
 <path fill="#24214b" d="M73 512V272a227 227 0 1 1 454 0v240z"/>
 {#each Array(53) as _,i (i)}<circle fill="#c191ff" cx={132+(i*157)%337} cy={99+(i*113)%352} r={1+i%4}/>{/each}
 <path fill="#f6a56d" d="M30 477h540v72H30z"/>
 <path fill="#67529e" d="M80 549h48v24H80zM472 549h48v24h-48z"/>
 {#each Array(11) as _,i (i)}<rect x={183+i*22} y="496" width="4" height="34" fill="#100e28"/>{/each}
 <circle cx="79" cy="513" r="26" fill="#100e28"/><circle cx="516" cy="513" r="26" fill="#76f6cc"/>
 <g transform="translate(97 52) scale(.68)"><g class="drift"><circle cx="300" cy="300" r="79" fill="#76f6cc"/>
    <circle cx="280" cy="277" r="63" fill="#100e28"/>{#each Array(4) as _, i (i)}<circle cx="300" cy="300" r={125+i*44} stroke="#67529e" fill="none" stroke-width="2"/>{/each}<g class="part"><g class="axle" style="transform-origin:300px 300px"><circle cx="300" cy="175" r="33" fill="#f6a56d"/>
    <circle cx="469" cy="300" r="24" fill="#c191ff"/>
    <circle cx="300" cy="513" r="13" fill="#76f6cc"/>
    <circle cx="43" cy="300" r="38" fill="#67529e"/></g></g></g>
 </g></svg>
</article>
<aside><p>A small planetarium.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #100e28 l c h);color:#c191ff;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,17.33vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#c191ff;color:#100e28;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.17)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
