<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　06</small><h1>Crown</h1></div>
<article>
 <svg role="img" aria-label="An urchin and its forest of spines." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#51114d"/><stop offset=".63" stop-color="#fe6c42"/><stop offset="1" stop-color="#51114d"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#51114d"/><stop offset="1" stop-color="#fae9c0"/></linearGradient>
 </defs>
 <circle cx="300" cy="300" r="271" fill="#fe6c42"/>
    <circle cx="300" cy="300" r="232" fill="#e6a2a7"/><g transform="translate(300 300) scale(0.81) translate(-300 -300)"><g class="drift">{#each Array(61) as _, i (i)}<g transform={"rotate(" + i * 5.9016 + " 300 300)"}><path d="M300 211L281 34L313 193" fill="#51114d"/>
    <ellipse cx="307" cy="138" rx="6" ry="103" fill="#381938"/></g>{/each}<circle cx="300" cy="300" r="152" fill="#381938"/><g class="part">{#each Array(27) as _, i (i)}<g transform={"rotate(" + i * 13.3333 + " 300 300)"}><circle cx="300" cy="168" r="8" fill="#fe6c42"/>
    <circle cx="300" cy="209" r="6" fill="#fae9c0"/>
    <circle cx="300" cy="236" r="4" fill="#fe6c42"/></g>{/each}{#each Array(11) as _, i (i)}<g transform={"rotate(" + i * 32.7273 + " 300 300)"}><ellipse cx="300" cy="253" rx="6" ry="34" fill="#fae9c0"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>An urchin and its forest of spines.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e6a2a7 l c h);color:#381938;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#381938;color:#e6a2a7;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.87) rotate(-7deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:10.8vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
