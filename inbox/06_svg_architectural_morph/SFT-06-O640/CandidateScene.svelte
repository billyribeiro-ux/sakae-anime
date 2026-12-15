<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　15</small><h1>Shoal</h1></div>
<figure>
 <svg role="img" aria-label="Anchovies cross in silver lines." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#178891"/><stop offset=".63" stop-color="#60b0a7"/><stop offset="1" stop-color="#178891"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#178891"/><stop offset="1" stop-color="#ed6654"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(9) as _, i (i)}<g transform={"translate("+(0+i*9)+" "+(0+i*53)+")"}><path d="M116 80Q344 24 442 89Q270 128 116 80L44 131L71 60L119 78" fill="#183349"/>
    <circle cx="394" cy="81" r="5" fill="#fafaed"/></g>{/each}<g class="part"><path d="M521 351Q350 319 149 379Q358 418 521 351L604 392L594 303" fill="#ed6654"/>
    <circle cx="204" cy="381" r="7" fill="#fafaed"/></g></g>
 </svg>
</figure>
<footer><p>Anchovies cross in silver lines.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #fafaed l c h);color:#183349;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#183349;color:#fafaed;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-32px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}div{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) scale(.972)}to{transform:rotate(7deg) scale(1.03)}}
 }
</style>
