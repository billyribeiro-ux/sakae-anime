<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　18</small><h1>Dynamo</h1></div>
<article>
 <svg role="img" aria-label="A current in a copper coil." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#ac6333"/><stop offset=".63" stop-color="#fc7846"/><stop offset="1" stop-color="#ac6333"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#ac6333"/><stop offset="1" stop-color="#8b9b77"/></linearGradient>
 </defs>
 <g class="drift">{#each Array(21) as _, i (i)}<ellipse cx={127+i*17} cy="300" rx="84" ry="190" fill="none" stroke="#ac6333" stroke-width="4"/>{/each}<g class="part"><g class="axle" style="transform-origin:300px 300px"><path d="M160 248H440V361H160" fill="#ffdb9a"/>
    <path d="M300 248H440V361H300" fill="#fc7846"/>
    <circle cx="300" cy="300" r="24" fill="#4a2923"/></g></g></g>
 </svg>
</article>
<aside><p>A current in a copper coil.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #4a2923 l c h);color:#ffdb9a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffdb9a;color:#4a2923;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:scale(.8)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 4.18s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
