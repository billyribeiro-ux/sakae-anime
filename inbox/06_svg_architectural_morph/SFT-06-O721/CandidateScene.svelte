<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>The pantry　/　21</small><h1>Praline</h1></div>
<figure>
 <svg role="img" aria-label="A chocolate box with one missing." viewBox="0 0 600 600">
 <defs>
 <radialGradient id="wash" cx=".51" cy=".46" r=".54"><stop stop-color="#984828"/><stop offset=".63" stop-color="#713025"/><stop offset="1" stop-color="#984828"/></radialGradient>
 <linearGradient id="tone" x2="0" y2="1"><stop stop-color="#984828"/><stop offset="1" stop-color="#eba584"/></linearGradient>
 </defs>
 <g class="drift"><path d="M53 85H547V521H53" fill="#f5b770"/>
    <path d="M68 98H532V506H68" fill="#2b1118"/>{#each Array(8) as _, i (i)}<g transform={"translate("+(141+i%3*154)+" "+(167+Math.floor(i/3)*136)+")"}><circle cx="0" cy="0" r="59" fill="#984828"/>
    <circle cx="0" cy="9" r="46" fill="#713025"/>
    <circle cx="-18" cy="-21" r="10" fill="#eba584"/></g>{/each}<g class="part"><circle cx="445" cy="433" r="58" fill="#984828"/>
    <circle cx="439" cy="430" r="45" fill="#f5b770"/>
    <circle cx="447" cy="435" r="31" fill="#713025"/></g></g>
 </svg>
</figure>
<footer><p>A chocolate box with one missing.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Plate again':'Pull apart'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #2b1118 l c h);color:#f5b770;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,14.86vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f5b770;color:#2b1118;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .part,.drift{transform-box:view-box;transform-origin:300px 300px}
 .open .part{transform:translateY(-96px) rotate(5deg)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,7.71vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .part{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .drift{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) scale(.972)}to{transform:rotate(4deg) scale(1.03)}}
 }
</style>
