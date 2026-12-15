<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Intertidal　/　03</small><h1>Brittle</h1></div>
<figure>
 <svg role="img" aria-label="Five arms write a slow spiral." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#df4516"/><stop offset=".63" stop-color="#df990e"/><stop offset="1" stop-color="#df4516"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#df4516"/><stop offset="1" stop-color="#fef8cc"/></linearGradient>
 </defs>
 {#each Array(14) as _, i (i)}<circle fill="none" stroke="#df990e" stroke-width="3" cx={300+248*Math.cos(i*2.4)} cy={300+255*Math.sin(i*2.4)} r={5+i%6*4}/>{/each}<g class="drift">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 300 300)"}><path d="M300 331Q197 259 305 131Q367 75 268 25Q464 52 366 186Q335 219 361 311" fill="#df4516"/></g>{/each}<g class="part">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 300 300)"}><path fill="none" d="M299 308Q269 241 327 159Q392 94 313 47" stroke="#fef8cc" stroke-width="8"/>
    <circle cx="321" cy="270" r="13" fill="#fef8cc"/>
    <circle cx="348" cy="210" r="9" fill="#fef8cc"/></g>{/each}<circle cx="300" cy="300" r="82" fill="#df990e"/>
    <circle cx="300" cy="300" r="52" fill="#df4516"/>
    <circle cx="300" cy="300" r="18" fill="#fef8cc"/></g></g>
 </svg>
</figure>
<footer><p>Five arms write a slow spiral.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Slack water':'Shift tide'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #ece6d1 l c h);color:#252934;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,14.86vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#252934;color:#ece6d1;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-32px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,7.71vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
