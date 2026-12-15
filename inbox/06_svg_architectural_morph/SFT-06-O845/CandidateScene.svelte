<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Fabrication　/　20</small><h1>Flux</h1></section>
<article>
 <svg role="img" aria-label="A circular magnetic trap." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#407259"/><stop offset=".63" stop-color="#f4df64"/><stop offset="1" stop-color="#407259"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#407259"/><stop offset="1" stop-color="#fddfce"/></linearGradient>
 </defs>
 <path fill="#b9de88" d="M96 0H504V600H96ZM22 78H578V522H22Z"/>
 <path fill="#093f31" d="M66 99H534V490H66Z"/>
 {#each Array(9) as _,i (i)}<rect width="20" height="25" x={120+i*42} y="34" fill="#093f31"/>
 <rect width="20" height="25" x={120+i*42} y="545" fill="#093f31"/>{/each}
 <path d="M52 301H547M303 68V523" stroke="#529665" stroke-width="3" stroke-dasharray="7 7"/>
 <g transform="translate(80 76) scale(.73)"><g class="drift">{#each Array(6) as _, i (i)}<g transform={"rotate("+i*30+" 300 300)"}><ellipse cx="300" cy="300" rx="94" ry="255" fill="none" stroke="#407259" stroke-width="3"/></g>{/each}<g class="part"><g class="axle" style="transform-origin:300px 300px">{#each Array(3) as _, i (i)}<g transform={"rotate(" + i * 120.0 + " 300 300)"}><circle cx="300" cy="161" r="27" fill="#b7ed98"/>
    <circle cx="318" cy="80" r="19" fill="#f4df64"/></g>{/each}</g></g><circle cx="300" cy="300" r="38" fill="#fddfce"/></g>
 </g></svg>
</article>
<aside><p>A circular magnetic trap.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #063824 l c h);color:#b7ed98;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#b7ed98;color:#063824;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.17)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}section{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
