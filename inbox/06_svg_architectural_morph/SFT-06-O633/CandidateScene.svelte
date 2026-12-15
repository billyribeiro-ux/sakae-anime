<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Intertidal　/　08</small><h1>Conch</h1></section>
<article>
 <svg role="img" aria-label="A folded shell opens to the sun." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f78b5c"/><stop offset=".63" stop-color="#f7ddb3"/><stop offset="1" stop-color="#f78b5c"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f78b5c"/><stop offset="1" stop-color="#b35d52"/></linearGradient>
 </defs>
 {#each Array(14) as _, i (i)}<circle fill="none" stroke="#f7ddb3" stroke-width="3" cx={300+248*Math.cos(i*2.4)} cy={300+255*Math.sin(i*2.4)} r={5+i%6*4}/>{/each}<g class="drift"><path d="M248 542Q-46 316 195 163L444 28Q375 87 469 246Q582 335 402 401" fill="#b35d52"/>
    <path d="M244 541Q433 179 485 248Q589 404 244 541" fill="#f78b5c"/>
    <ellipse cx="432" cy="339" rx="44" ry="78" fill="#3d2940"/><g class="part"><path fill="none" d="M196 164Q398 141 459 267" stroke="#f7ddb3" stroke-width="5"/>
    <path fill="none" d="M75 283Q289 261 368 398" stroke="#f7ddb3" stroke-width="5"/>
    <path fill="none" d="M263 131Q410 116 429 210" stroke="#f7ddb3" stroke-width="5"/>
    <path d="M37 217L166 226L96 301" fill="#f7ddb3"/></g></g>
 </svg>
</article>
<aside><p>A folded shell opens to the sun.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #b8d8c4 l c h);color:#3d2940;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#3d2940;color:#b8d8c4;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(1.14)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-9deg) scale(.972)}to{transform:rotate(9deg) scale(1.03)}}
 }
</style>
