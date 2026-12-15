<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Fabrication　/　06</small><h1>Tape</h1></div>
<article>
 <svg role="img" aria-label="Two reels and a leader." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#f2e8d8"/><stop offset=".63" stop-color="#c53b2b"/><stop offset="1" stop-color="#f2e8d8"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#f2e8d8"/><stop offset="1" stop-color="#808888"/></linearGradient>
 </defs>
 <g class="drift"><path d="M32 90H568V503H32" fill="#2a2632"/>
    <path d="M44 104H556V386H44" fill="#f2e8d8"/>
    <path d="M265 418H335V469H265" fill="#c53b2b"/><g class="part"><g class="axle" style="transform-origin:173px 249px"><circle cx="173" cy="249" r="116" fill="#2a2632"/>{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 173 249)"}><circle cx="174" cy="180" r="34" fill="#f2e8d8"/></g>{/each}</g><g class="axle" style="transform-origin:422px 249px"><circle cx="422" cy="249" r="116" fill="#e6b273"/>{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 422 249)"}><circle cx="422" cy="181" r="30" fill="#2a2632"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>Two reels and a leader.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #e6b273 l c h);color:#2a2632;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#2a2632;color:#e6b273;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-38px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:12vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
