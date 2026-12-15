<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Fabrication　/　16</small><h1>Loom</h1></header>
<article>
 <svg role="img" aria-label="A frame on a single pivot." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#d1a855"/><stop offset=".63" stop-color="#3e7574"/><stop offset="1" stop-color="#d1a855"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#d1a855"/><stop offset="1" stop-color="#a6372a"/></linearGradient>
 </defs>
 <g class="drift"><circle cx="300" cy="301" r="62" fill="#f9dfb1"/>
    <circle cx="300" cy="301" r="51" fill="#222324"/><g class="part"><g class="axle" style="transform-origin:300px 300px">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 300 300)"}><path d="M300 61L450 188L373 262L331 135" fill="#3e7574"/>
    <path d="M103 201L270 38L201 173" fill="#d1a855"/></g>{/each}</g></g></g>
 </svg>
</article>
<aside><p>A frame on a single pivot.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Forward':'Reverse'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #222324 l c h);color:#f9dfb1;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f9dfb1;color:#222324;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-38px)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:12vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .axle{animation:turn 11s linear infinite} .open .axle{animation-direction:reverse;animation-duration:3.7s} @keyframes turn{to{transform:rotate(360deg)}} .drift{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-1deg) scale(.997)}to{transform:rotate(1deg) scale(1.003)}}
 }
</style>
